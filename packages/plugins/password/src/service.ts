import sodium from "sodium-native";

const {
  crypto_pwhash_MEMLIMIT_MODERATE: memLimit,
  crypto_pwhash_OPSLIMIT_MODERATE: opsLimit,
  crypto_pwhash_str: hashStr,
  crypto_pwhash_str_verify: verifyHash,
  crypto_pwhash_STRBYTES: bufferSize
} = sodium;

export class PasswordService {
  public async hash(password: string): Promise<Uint8Array<ArrayBuffer>> {
    const outputBuffer = Buffer.alloc(bufferSize);
    hashStr(
      outputBuffer,
      Buffer.from(password),
      opsLimit,
      memLimit
    );
    return new Uint8Array(outputBuffer);
  }

  public async verify(hash: Uint8Array<ArrayBuffer>, password: string): Promise<boolean> {
    return verifyHash(Buffer.from(hash), Buffer.from(password));
  }
}
