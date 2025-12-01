const { expect } = require("chai");
const { ethers } = require("hardhat");
describe("Token contract", function () {
it("Should return name after deployment", async function () {
const myNftContract = await ethers.deployContract("GameItem");
const deployedName = await myNftContract.name();
expect(deployedName).to.equal("GameItem");
});
});