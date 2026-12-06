# Final Cloud Firestore Rules for `cyberdsr-c47a1`

Paste this exact code into **Firebase Console → Cloud Firestore → Rules** and click **Publish**:

```rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /dsr_csc_suite/{docId} {
      allow read, write: if true;
    }
    match /dsr_csc_suite/{docId}/{subCol=**} {
      allow read, write: if true;
    }
  }
}
```
