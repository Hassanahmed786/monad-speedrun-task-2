import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

const config: HardhatUserConfig = {
  solidity: "0.8.20",
  networks: {
    monad: {
      url: "https://testnet-rpc.monad.xyz",
      chainId: 10143,
      accounts: ["0xca67a049c86dcf1b76ba7cafe20edbb9b22384f893ac4651fda5bb38d81827a6"]
    }
  }
};

export default config;
