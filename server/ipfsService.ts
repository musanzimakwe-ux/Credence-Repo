/**
 * IPFS Service for Credence
 * Handles decentralized storage of credential metadata and W3C VC documents
 * Uses Pinata API for IPFS pinning (production-ready)
 * Falls back to local IPFS node for development
 */

import axios from "axios";

interface CredentialMetadata {
  id: string;
  type: string;
  issuer: string;
  recipient: string;
  field: string;
  issuedAt: number;
  expiresAt?: number;
  credentialSubject: {
    name: string;
    email: string;
    achievements: string[];
  };
  proof?: {
    type: string;
    created: string;
    verificationMethod: string;
    signatureValue: string;
  };
}

interface IPFSUploadResult {
  hash: string;
  url: string;
  pinned: boolean;
}

class IPFSService {
  private pinataApiKey: string;
  private pinataApiSecret: string;
  private ipfsGateway: string;
  private localNodeUrl: string;

  constructor() {
    // Use Pinata for production, local node for development
    this.pinataApiKey = process.env.PINATA_API_KEY || "";
    this.pinataApiSecret = process.env.PINATA_API_SECRET || "";
    this.ipfsGateway = process.env.IPFS_GATEWAY || "https://gateway.pinata.cloud";
    this.localNodeUrl = process.env.IPFS_LOCAL_NODE || "http://localhost:5001";
  }

  /**
   * Upload credential metadata to IPFS
   * @param metadata Credential metadata object
   * @returns IPFS hash and URL
   */
  async uploadCredentialMetadata(
    metadata: CredentialMetadata
  ): Promise<IPFSUploadResult> {
    try {
      // Try Pinata first (production)
      if (this.pinataApiKey && this.pinataApiSecret) {
        return await this.uploadToPinata(metadata);
      }

      // Fallback to local IPFS node
      return await this.uploadToLocalNode(metadata);
    } catch (error) {
      console.error("[IPFS] Upload failed:", error);
      throw new Error("Failed to upload credential metadata to IPFS");
    }
  }

  /**
   * Upload to Pinata (production IPFS pinning service)
   */
  private async uploadToPinata(
    metadata: CredentialMetadata
  ): Promise<IPFSUploadResult> {
    const url = "https://api.pinata.cloud/pinning/pinJSONToIPFS";

    const data = JSON.stringify({
      pinataContent: metadata,
      pinataMetadata: {
        name: `credential-${metadata.id}`,
        keyvalues: {
          credentialType: metadata.type,
          issuer: metadata.issuer,
          recipient: metadata.recipient,
          field: metadata.field,
        },
      },
    });

    const response = await axios.post(url, data, {
      headers: {
        "Content-Type": "application/json",
        pinata_api_key: this.pinataApiKey,
        pinata_secret_api_key: this.pinataApiSecret,
      },
    });

    const ipfsHash = response.data.IpfsHash;
    return {
      hash: ipfsHash,
      url: `${this.ipfsGateway}/ipfs/${ipfsHash}`,
      pinned: true,
    };
  }

  /**
   * Upload to local IPFS node (development)
   */
  private async uploadToLocalNode(
    metadata: CredentialMetadata
  ): Promise<IPFSUploadResult> {
    const formData = new FormData();
    const blob = new Blob([JSON.stringify(metadata)], {
      type: "application/json",
    });
    formData.append("file", blob, `credential-${metadata.id}.json`);

    const response = await axios.post(
      `${this.localNodeUrl}/api/v0/add`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    const ipfsHash = response.data.Hash;
    return {
      hash: ipfsHash,
      url: `${this.ipfsGateway}/ipfs/${ipfsHash}`,
      pinned: false,
    };
  }

  /**
   * Retrieve credential metadata from IPFS
   * @param ipfsHash IPFS hash
   * @returns Credential metadata
   */
  async retrieveCredentialMetadata(
    ipfsHash: string
  ): Promise<CredentialMetadata> {
    try {
      const url = `${this.ipfsGateway}/ipfs/${ipfsHash}`;
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("[IPFS] Retrieval failed:", error);
      throw new Error("Failed to retrieve credential metadata from IPFS");
    }
  }

  /**
   * Pin credential to IPFS (ensure persistence)
   * @param ipfsHash IPFS hash to pin
   */
  async pinCredential(ipfsHash: string): Promise<boolean> {
    try {
      if (!this.pinataApiKey || !this.pinataApiSecret) {
        console.warn("[IPFS] Pinata credentials not configured, skipping pin");
        return false;
      }

      const url = "https://api.pinata.cloud/pinning/pinByHash";
      const data = {
        hashesToPin: [ipfsHash],
      };

      await axios.post(url, data, {
        headers: {
          pinata_api_key: this.pinataApiKey,
          pinata_secret_api_key: this.pinataApiSecret,
        },
      });

      return true;
    } catch (error) {
      console.error("[IPFS] Pinning failed:", error);
      return false;
    }
  }

  /**
   * Unpin credential from IPFS
   * @param ipfsHash IPFS hash to unpin
   */
  async unpinCredential(ipfsHash: string): Promise<boolean> {
    try {
      if (!this.pinataApiKey || !this.pinataApiSecret) {
        console.warn("[IPFS] Pinata credentials not configured, skipping unpin");
        return false;
      }

      const url = `https://api.pinata.cloud/pinning/unpin/${ipfsHash}`;

      await axios.delete(url, {
        headers: {
          pinata_api_key: this.pinataApiKey,
          pinata_secret_api_key: this.pinataApiSecret,
        },
      });

      return true;
    } catch (error) {
      console.error("[IPFS] Unpinning failed:", error);
      return false;
    }
  }

  /**
   * Create W3C Verifiable Credential format
   * @param metadata Credential metadata
   * @param proofSignature Proof signature from smart contract
   * @returns W3C VC document
   */
  createVerifiableCredential(
    metadata: CredentialMetadata,
    proofSignature: string
  ): CredentialMetadata {
    return {
      ...metadata,
      proof: {
        type: "EcdsaSecp256k1Signature2019",
        created: new Date().toISOString(),
        verificationMethod: `did:polygon:${metadata.issuer}#key-1`,
        signatureValue: proofSignature,
      },
    };
  }

  /**
   * Generate IPFS gateway URL
   * @param ipfsHash IPFS hash
   * @returns Full gateway URL
   */
  getGatewayUrl(ipfsHash: string): string {
    return `${this.ipfsGateway}/ipfs/${ipfsHash}`;
  }

  /**
   * Verify IPFS hash format
   * @param hash IPFS hash to verify
   * @returns True if valid IPFS hash
   */
  isValidIPFSHash(hash: string): boolean {
    // IPFS hashes start with Qm (v0) or bafy (v1)
    return /^(Qm[a-zA-Z0-9]{44}|bafy[a-zA-Z0-9]{55,})$/.test(hash);
  }
}

export const ipfsService = new IPFSService();
