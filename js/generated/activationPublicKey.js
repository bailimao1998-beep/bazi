// 由 scripts/generate-invite-code.mjs 生成，随应用分发用于离线校验邀请码。
export const ACTIVATION_PUBLIC_KEY_JWK = {
  "key_ops": [
    "verify"
  ],
  "ext": true,
  "kty": "EC",
  "x": "4-TE3t2JjLqP1aEvVz5g4HuGCU9tn6HfYSk0eBzidTU",
  "y": "FFJHINhCoJqwIK4zGeolQyw6Zq-BsD5OZllhRCz9wyE",
  "crv": "P-256"
};
