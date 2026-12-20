import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { Url } from '../src/models/url.model.js';
import { createShortUrl } from '../src/services/url.service.js';
import { setupTestDatabase } from './helpers/database.js';

setupTestDatabase();

describe('URL service — collision handling', () => {
  it('should retry when a short code already exists', async () => {
    await Url.create({
      originalUrl: 'https://test.com',
      shortCode: 'aB3xK9',
    });

    let attempts = 0;

    const generateCode = () => {
      attempts++;

      return attempts === 1
        ? 'aB3xK9'
        : 'cD8mL2';
    };

    const result = await createShortUrl(
      'https://test.org',
      generateCode
    );
    
    assert.equal(result.shortCode, 'cD8mL2');
    assert.equal(attempts, 2);
    assert.equal(await Url.countDocuments(), 2);
  });

  it('should fail after exhausting all attempts', async () => {
    await Url.create({
      originalUrl: 'https://test.com',
      shortCode: 'SQU4kj',
    });

    let attempts = 0;

    const generateCode = () => {
      attempts++;
      return 'SQU4kj';
    };

    await assert.rejects(
      () => createShortUrl(
        'https://test.org',
        generateCode
      ),
      /Service Unavailable Error: Unable to allocate a unique short code/
    );

    assert.equal(attempts, 5);
    assert.equal(await Url.countDocuments(), 1);
  });
});