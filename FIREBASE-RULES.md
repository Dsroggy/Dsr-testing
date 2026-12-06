# Firebase Rules for `cyberdsr-c47a1` (Realtime Database + Cloud Firestore)

## 1. Realtime Database Rules (Required for Live Admin -> Index Control)
Paste into **Firebase Console → Realtime Database → Rules** and click **Publish**:

```json
{
  "rules": {
    "dsr_csc_suite": {
      ".read": true,
      ".write": true
    }
  }
}
```

## 2. Cloud Firestore Rules
Paste into **Firebase Console → Cloud Firestore → Rules** and click **Publish**:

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
