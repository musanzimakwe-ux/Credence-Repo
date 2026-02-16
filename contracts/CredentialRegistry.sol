// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title CredentialRegistry
 * @dev Decentralized credential registry for Credence platform
 * Stores immutable credential hashes on Polygon blockchain
 * Enables transparent verification of academic and professional credentials
 */

contract CredentialRegistry {
    
    // Credential structure
    struct Credential {
        bytes32 credentialHash;           // IPFS hash of credential metadata
        address issuer;                   // Institution or authority issuing credential
        address recipient;                // Learner receiving credential
        uint256 issuedAt;                 // Timestamp of issuance
        string credentialType;            // Type: "course", "degree", "certification"
        string field;                     // Field of study
        bool isRevoked;                   // Revocation status
        string revokeReason;              // Reason for revocation if applicable
    }

    // Mapping: credential ID => Credential
    mapping(bytes32 => Credential) public credentials;
    
    // Mapping: recipient address => array of credential IDs
    mapping(address => bytes32[]) public recipientCredentials;
    
    // Mapping: issuer address => array of credential IDs issued
    mapping(address => bytes32[]) public issuerCredentials;
    
    // Mapping: issuer address => authorized status
    mapping(address => bool) public authorizedIssuers;
    
    // Admin address
    address public admin;
    
    // Events
    event CredentialIssued(
        bytes32 indexed credentialId,
        address indexed issuer,
        address indexed recipient,
        string credentialType,
        string field,
        uint256 issuedAt
    );
    
    event CredentialRevoked(
        bytes32 indexed credentialId,
        string reason,
        uint256 revokedAt
    );
    
    event IssuerAuthorized(
        address indexed issuer,
        uint256 authorizedAt
    );
    
    event IssuerDeauthorized(
        address indexed issuer,
        uint256 deauthorizedAt
    );

    // Modifiers
    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can call this function");
        _;
    }

    modifier onlyAuthorizedIssuer() {
        require(authorizedIssuers[msg.sender], "Issuer not authorized");
        _;
    }

    modifier credentialExists(bytes32 _credentialId) {
        require(credentials[_credentialId].issuedAt != 0, "Credential does not exist");
        _;
    }

    // Constructor
    constructor() {
        admin = msg.sender;
        authorizedIssuers[msg.sender] = true;
    }

    /**
     * @dev Issue a new credential
     * @param _credentialHash IPFS hash of credential metadata
     * @param _recipient Address of credential recipient
     * @param _credentialType Type of credential (course, degree, certification)
     * @param _field Field of study
     * @return credentialId The ID of the issued credential
     */
    function issueCredential(
        bytes32 _credentialHash,
        address _recipient,
        string memory _credentialType,
        string memory _field
    ) public onlyAuthorizedIssuer returns (bytes32) {
        require(_recipient != address(0), "Invalid recipient address");
        require(_credentialHash != bytes32(0), "Invalid credential hash");
        require(bytes(_credentialType).length > 0, "Credential type required");
        require(bytes(_field).length > 0, "Field required");

        // Generate credential ID
        bytes32 credentialId = keccak256(
            abi.encodePacked(
                msg.sender,
                _recipient,
                _credentialHash,
                block.timestamp
            )
        );

        // Create credential
        credentials[credentialId] = Credential({
            credentialHash: _credentialHash,
            issuer: msg.sender,
            recipient: _recipient,
            issuedAt: block.timestamp,
            credentialType: _credentialType,
            field: _field,
            isRevoked: false,
            revokeReason: ""
        });

        // Add to recipient and issuer arrays
        recipientCredentials[_recipient].push(credentialId);
        issuerCredentials[msg.sender].push(credentialId);

        emit CredentialIssued(
            credentialId,
            msg.sender,
            _recipient,
            _credentialType,
            _field,
            block.timestamp
        );

        return credentialId;
    }

    /**
     * @dev Revoke a credential
     * @param _credentialId ID of credential to revoke
     * @param _reason Reason for revocation
     */
    function revokeCredential(
        bytes32 _credentialId,
        string memory _reason
    ) public credentialExists(_credentialId) {
        Credential storage credential = credentials[_credentialId];
        
        require(
            msg.sender == credential.issuer || msg.sender == admin,
            "Only issuer or admin can revoke"
        );
        require(!credential.isRevoked, "Credential already revoked");

        credential.isRevoked = true;
        credential.revokeReason = _reason;

        emit CredentialRevoked(_credentialId, _reason, block.timestamp);
    }

    /**
     * @dev Verify a credential
     * @param _credentialId ID of credential to verify
     * @return isValid True if credential exists and is not revoked
     */
    function verifyCredential(bytes32 _credentialId)
        public
        view
        credentialExists(_credentialId)
        returns (bool)
    {
        return !credentials[_credentialId].isRevoked;
    }

    /**
     * @dev Get credential details
     * @param _credentialId ID of credential
     * @return credential The credential data
     */
    function getCredential(bytes32 _credentialId)
        public
        view
        credentialExists(_credentialId)
        returns (Credential memory)
    {
        return credentials[_credentialId];
    }

    /**
     * @dev Get all credentials for a recipient
     * @param _recipient Address of recipient
     * @return Array of credential IDs
     */
    function getRecipientCredentials(address _recipient)
        public
        view
        returns (bytes32[] memory)
    {
        return recipientCredentials[_recipient];
    }

    /**
     * @dev Get all credentials issued by an issuer
     * @param _issuer Address of issuer
     * @return Array of credential IDs
     */
    function getIssuerCredentials(address _issuer)
        public
        view
        returns (bytes32[] memory)
    {
        return issuerCredentials[_issuer];
    }

    /**
     * @dev Authorize an issuer
     * @param _issuer Address to authorize
     */
    function authorizeIssuer(address _issuer) public onlyAdmin {
        require(_issuer != address(0), "Invalid issuer address");
        require(!authorizedIssuers[_issuer], "Issuer already authorized");

        authorizedIssuers[_issuer] = true;
        emit IssuerAuthorized(_issuer, block.timestamp);
    }

    /**
     * @dev Deauthorize an issuer
     * @param _issuer Address to deauthorize
     */
    function deauthorizeIssuer(address _issuer) public onlyAdmin {
        require(authorizedIssuers[_issuer], "Issuer not authorized");

        authorizedIssuers[_issuer] = false;
        emit IssuerDeauthorized(_issuer, block.timestamp);
    }

    /**
     * @dev Check if an address is an authorized issuer
     * @param _issuer Address to check
     * @return True if authorized
     */
    function isAuthorizedIssuer(address _issuer) public view returns (bool) {
        return authorizedIssuers[_issuer];
    }

    /**
     * @dev Transfer admin rights
     * @param _newAdmin Address of new admin
     */
    function transferAdmin(address _newAdmin) public onlyAdmin {
        require(_newAdmin != address(0), "Invalid admin address");
        admin = _newAdmin;
    }
}
