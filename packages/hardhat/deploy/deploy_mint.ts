import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";
import { Contract } from "ethers";

const deployPromptMint: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  await deploy("PromptMint", {
    from: deployer,
    args: [],
    log: true,
    autoMine: true,
  });

  const promptMint = await hre.ethers.getContract<Contract>("PromptMint", deployer);
  console.log("👋 PromptMint deployed!");
};

export default deployPromptMint;

deployPromptMint.tags = ["PromptMint"];