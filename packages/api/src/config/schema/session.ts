import sodium from "sodium-native";
import { Type } from "typebox";

/**
 * @see https://libsodium.gitbook.io/doc/password_hashing/default_phf
 */
const {
  crypto_pwhash_BYTES_MAX: secretMaxLength,
  crypto_pwhash_BYTES_MIN: secretMinLength,
  crypto_pwhash_SALTBYTES: saltLength
} = sodium;

export const session = Type.Object({
  salt: Type.String({ maxLength: saltLength, minLength: saltLength }),
  secret: Type.String({ maxLength: secretMaxLength, minLength: secretMinLength })
}, {

  additionalProperties: false,
  description: "All session related configuration",
  title: "Session Configuration"
});
