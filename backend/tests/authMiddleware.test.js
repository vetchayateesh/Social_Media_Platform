import { describe, expect, it, vi } from 'vitest';

import jwt from 'jsonwebtoken';
import authMiddleWare from '../Middleware/authMiddleWare.js';

process.env.JWT_KEY = process.env.JWT_KEY || 'test-secret';

describe('authMiddleWare', () => {
  it('returns 401 when no bearer token is provided', async () => {
    const req = { headers: {}, body: {} };
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    const next = vi.fn();

    await authMiddleWare(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('calls next and sets authUserId for valid token', async () => {
    const token = jwt.sign({ id: 'abc123' }, process.env.JWT_KEY);

    const req = {
      headers: { authorization: `Bearer ${token}` },
      body: {},
    };
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    const next = vi.fn();

    await authMiddleWare(req, res, next);

    expect(req.authUserId).toBe('abc123');
    expect(next).toHaveBeenCalledOnce();
  });
});
