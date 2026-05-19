import {
    capitalizeText,
    createArray
} from "./index.js";

import { assert, expect, should } from "chai";
should();
describe('capitalizeTextWithAssert', function () {
    it('should capitalize the text', () => {
        assert.typeOf(capitalizeText('hello'), 'string');
    });
    it('should return the capitalized text', () => {
        assert.equal(capitalizeText('hello'), 'HELLO');
    });
    it('should throw an error if the input is not a string', () => {
        assert.throws(() => capitalizeText(12), TypeError);
    });
    it('should throw an error if the input is not a string', () => {
        assert.throws(() => capitalizeText(12), 'parameter should be string');
    });
});

describe('capitalizeTextWithExpect', function () {
    this.timeout(5000)
    it('should capitalize the text', () => {
        expect(capitalizeText('hello')).to.be.a('string');
    });
    it('should return the capitalized text', () => {
        expect(capitalizeText('hello')).to.equal('HELLO');
    });
    it('should throw an error if the input is not a string', () => {
        expect(() => capitalizeText(12)).to.throw(TypeError);
    });
    it('should throw an error if the input is not a string', () => {
        expect(() => capitalizeText(12)).to.throw('parameter should be string');
    });
});

describe('capitalizeTextWithShould', function () {
    this.timeout(5000)
    it('should capitalize the text', () => {
        capitalizeText('hello').should.be.a('string');
    });
    it('should return the capitalized text', () => {
        capitalizeText('hello').should.equal('HELLO');
    });
    it('should throw an error if the input is not a string', () => {
        (() => capitalizeText(12)).should.throw(TypeError);
    });
    it('should throw an error if the input is not a string', () => {
        (() => capitalizeText(12)).should.throw('parameter should be string');
    });
});



describe('createArrayWithAssert', function () {
    let num = 1;
    this.timeout(6000);
    beforeEach(() => {
        num++;
    });
    it("waits 5 seconds", function (done) {
        setTimeout(function () {
            done();
        }, 5000);
    });
    it('should return an array', () => {
        assert.typeOf(createArray(num), 'array');
    });

    it('should return an array of length equal to the passed number', () => {
        assert.equal(createArray(num).length, num);
    });

    it('should include 1 in the array', () => {
        assert.include(createArray(num), 1);
    });
});

describe('createArrayWithExpect', function () {
    let num = 1;
    this.timeout(6000);
    beforeEach(() => {
        num++;
    });

    it("waits 5 seconds", function (done) {
        setTimeout(function () {
            done();
        }, 5000);
    });

    it('should return an array', () => {
        expect(createArray(num)).to.be.an('array');
    });

    it('should return an array of length equal to the passed number', () => {
        expect(createArray(num)).to.have.lengthOf(num);
    });

    it('should include 1 in the array', () => {
        expect(createArray(num)).to.include(1);
    });
});

describe('createArrayWithShould', function () {
    let num = 1;
    this.timeout(6000)
    beforeEach(() => {
        num++;
    });

    it("waits 5 seconds", function (done) {
        setTimeout(function () {
            done();
        }, 5000);
    });

    it('should return an array', () => {
        createArray(num).should.be.an('array');
    });

    it('should return an array of length equal to the passed number', () => {
        createArray(num).should.have.lengthOf(num);
    });

    it('should include 1 in the array', () => {
        createArray(num).should.include(1);
    });
});
