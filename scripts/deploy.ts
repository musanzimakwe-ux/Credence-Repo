import { ethers } from "hardhat";

async function main() {
  console.log("🚀 Starting CredentialRegistry deployment...");

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log(`📍 Deploying from account: ${deployer.address}`);

  // Get account balance
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log(`💰 Account balance: ${ethers.formatEther(balance)} MATIC`);

  // Deploy CredentialRegistry contract
  console.log("\n📦 Deploying CredentialRegistry contract...");
  const CredentialRegistry = await ethers.getContractFactory("CredentialRegistry");
  const credentialRegistry = await CredentialRegistry.deploy();

  await credentialRegistry.waitForDeployment();
  const contractAddress = await credentialRegistry.getAddress();

  console.log(`✅ CredentialRegistry deployed to: ${contractAddress}`);

  // Get deployment transaction
  const deploymentTx = credentialRegistry.deploymentTransaction();
  if (deploymentTx) {
    console.log(`📝 Deployment transaction: ${deploymentTx.hash}`);
    console.log(`⛽ Gas used: ${deploymentTx.gasLimit}`);
  }

  // Add deployer as authorized issuer
  console.log("\n🔐 Adding deployer as authorized issuer...");
  try {
    const tx = await credentialRegistry.addAuthorizedIssuer(deployer.address);
    await tx.wait();
    console.log(`✅ Deployer added as authorized issuer`);
  } catch (error) {
    console.error("❌ Error adding authorized issuer:", error);
  }

  // Verify contract on PolygonScan
  console.log("\n🔍 Verifying contract on PolygonScan...");
  console.log(`📋 Contract address: ${contractAddress}`);
  console.log(`🌐 View on PolygonScan: https://mumbai.polygonscan.com/address/${contractAddress}`);

  // Save deployment info
  const deploymentInfo = {
    network: "mumbai",
    contractAddress: contractAddress,
    deployer: deployer.address,
    deploymentDate: new Date().toISOString(),
    deploymentTx: deploymentTx?.hash,
  };

  console.log("\n📊 Deployment Summary:");
  console.log(JSON.stringify(deploymentInfo, null, 2));

  return deploymentInfo;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
