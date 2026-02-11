const hre = require("hardhat");

async function main() {
    console.log("========================================");
    console.log("Deploying contracts to Sepolia...");
    console.log("========================================\n");

    const [deployer] = await hre.ethers.getSigners();
    console.log("Deploying with account:", deployer.address);

    const balance = await hre.ethers.provider.getBalance(deployer.address);
    console.log("Account balance:", hre.ethers.formatEther(balance), "ETH\n");

    // Deploy TestContracts - VulnerableContract
    console.log("1. Deploying VulnerableContract...");
    const VulnerableContract = await hre.ethers.getContractFactory("VulnerableContract");
    const vulnerable = await VulnerableContract.deploy();
    await vulnerable.waitForDeployment();
    const vulnerableAddress = await vulnerable.getAddress();
    console.log("   VulnerableContract deployed to:", vulnerableAddress);

    // Deploy TestContracts - SafeContract
    console.log("\n2. Deploying SafeContract...");
    const SafeContract = await hre.ethers.getContractFactory("SafeContract");
    const safe = await SafeContract.deploy();
    await safe.waitForDeployment();
    const safeAddress = await safe.getAddress();
    console.log("   SafeContract deployed to:", safeAddress);

    // Deploy TestContracts - TokenContract
    console.log("\n3. Deploying TokenContract...");
    const TokenContract = await hre.ethers.getContractFactory("TokenContract");
    const token = await TokenContract.deploy(hre.ethers.parseEther("1000000"));
    await token.waitForDeployment();
    const tokenAddress = await token.getAddress();
    console.log("   TokenContract deployed to:", tokenAddress);

    // Summary
    console.log("\n========================================");
    console.log("DEPLOYMENT COMPLETE!");
    console.log("========================================");
    console.log("\nDeployed Contract Addresses:");
    console.log("------------------------------------");
    console.log("VulnerableContract:", vulnerableAddress);
    console.log("SafeContract:      ", safeAddress);
    console.log("TokenContract:     ", tokenAddress);
    console.log("------------------------------------");
    console.log("\nView on Etherscan:");
    console.log(`https://sepolia.etherscan.io/address/${vulnerableAddress}`);
    console.log(`https://sepolia.etherscan.io/address/${safeAddress}`);
    console.log(`https://sepolia.etherscan.io/address/${tokenAddress}`);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
