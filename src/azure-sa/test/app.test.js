const assert = require('assert');
const request = require('supertest');

process.env.AZURE_STORAGE_ACCOUNT_NAME = 'testaccount';
process.env.AZURE_STORAGE_ACCOUNT_KEY = Buffer.from('test-key').toString('base64');
process.env.AZURE_CONTAINER_NAME = 'test-container';

const app = require('../index');

describe('FileVault (Azure Blob Storage)', () => {
    it('GET /files returns a list of files', async () => {
        const res = await request(app).get('/files');
        assert.strictEqual(res.status, 200);
        assert.ok(Array.isArray(res.body));
    });

    it('POST /upload without a file name returns 400', async () => {
        const res = await request(app).post('/upload');
        assert.strictEqual(res.status, 400);
        assert.strictEqual(res.text, 'File name is required.');
    });

    it('POST /upload with a name but no file returns 400', async () => {
        const res = await request(app).post('/upload').field('note', 'report');
        assert.strictEqual(res.status, 400);
        assert.strictEqual(res.text, 'No file uploaded.');
    });

    it('serves the home page', async () => {
        const res = await request(app).get('/');
        assert.strictEqual(res.status, 200);
        assert.match(res.headers['content-type'], /html/);
    });
});
