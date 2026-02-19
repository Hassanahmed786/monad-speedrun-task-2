import { loadFixture } from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { expect } from "chai";
import hre from "hardhat";

describe("MyNFT", function () {
  async function deployMyNFTFixture() {
    const [owner, otherAccount] = await hre.ethers.getSigners();

    const MyNFT = await hre.ethers.getContractFactory("MyNFT");
    const myNFT = await MyNFT.deploy();

    return { myNFT, owner, otherAccount };
  }

  describe("Deployment", function () {
    it("Should set the right name and symbol", async function () {
      const { myNFT } = await loadFixture(deployMyNFTFixture);

      expect(await myNFT.name()).to.equal("MyNFT");
      expect(await myNFT.symbol()).to.equal("MNFT");
    });

    it("Should set the right owner", async function () {
      const { myNFT, owner } = await loadFixture(deployMyNFTFixture);

      expect(await myNFT.hasRole(await myNFT.DEFAULT_ADMIN_ROLE(), owner.address)).to.equal(true);
      expect(await myNFT.hasRole(await myNFT.MINTER_ROLE(), owner.address)).to.equal(true);
    });
  });

  describe("Minting", function () {
    it("Should allow minter to mint", async function () {
      const { myNFT, owner, otherAccount } = await loadFixture(deployMyNFTFixture);

      await myNFT.safeMint(otherAccount.address);
      expect(await myNFT.balanceOf(otherAccount.address)).to.equal(1);
    });

    it("Should revert if non-minter tries to mint", async function () {
      const { myNFT, otherAccount } = await loadFixture(deployMyNFTFixture);

      await expect(myNFT.connect(otherAccount).safeMint(otherAccount.address)).to.be.reverted;
    });
  });
});
