import test from 'node:test';
import assert from 'node:assert/strict';
import authReducer, { login, logout, setAccessToken, setInitializing } from '../src/store/authSlice.js';

test('Frontend authSlice manages in-memory accessToken, user DTO, and logout cleanup', () => {
    const initial = authReducer(undefined, { type: '@@INIT' });
    assert.equal(initial.status, false);
    assert.equal(initial.data, null);
    assert.equal(initial.accessToken, null);
    assert.equal(initial.initializing, true);

    const loggedIn = authReducer(
        initial,
        login({
            user: { _id: 'u1', fullName: 'Alice', profession: 'Patient' },
            accessToken: 'jwt-access-1',
        })
    );
    assert.equal(loggedIn.status, true);
    assert.equal(loggedIn.data.profession, 'Patient');
    assert.equal(loggedIn.accessToken, 'jwt-access-1');
    assert.equal(loggedIn.initializing, false);

    const rotated = authReducer(loggedIn, setAccessToken('jwt-access-2'));
    assert.equal(rotated.accessToken, 'jwt-access-2');

    const loggedOut = authReducer(rotated, logout());
    assert.equal(loggedOut.status, false);
    assert.equal(loggedOut.data, null);
    assert.equal(loggedOut.accessToken, null);

    const doneInit = authReducer(initial, setInitializing(false));
    assert.equal(doneInit.initializing, false);
});
