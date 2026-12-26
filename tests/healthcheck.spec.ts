import { test, expect } from '@playwright/test';

test.describe('health check - restful booker', () => {

    test('GET /ping - debe confirmar que la api está respondiendo', async ({ request }) => {

        const response = await request.get('/ping');

        expect(response.status()).toBe(201); //restul booker /ping  devuelve 201 created cuando esta activa
    });
})