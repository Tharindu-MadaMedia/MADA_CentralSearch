# Production repository configuration candidates

These complete candidates use the owner-confirmed Production repository IDs and the documented intended mappings and filters. Current live Production JSON was not available to this review: compare each current record and retain all production-specific settings before applying. Do not overwrite a live record solely on the basis of these examples.

## SEARCH / Search.Global.Repository.COMMUNICATION

```json
{
  "schemaVersion": 1,
  "code": "COMMUNICATION",
  "enabled": true,
  "displayName": "Communications",
  "displayOrder": 10,
  "icon": "Mail",
  "repositoryType": "DocumentLibrary",
  "listId": "e44bb26f-2804-4322-8bbe-6738cba606a0",
  "resultType": "Communication",
  "managedProperties": {
    "subject": "MadaEmailSubject",
    "investor": "MadaInvestorLookup",
    "businessDate": "MadaEmailDate",
    "sender": "MadaFromAddress",
    "recipient": "MadaToAddress",
    "direction": "MadaCommunicationDirection",
    "communicationType": "MadaCommunicationType"
  },
  "filters": [
    "investor",
    "businessDate",
    "sender",
    "recipient",
    "direction",
    "communicationType"
  ],
  "navigation": {
    "mode": "DocumentPath"
  },
  "keywordSearchFields": [
    "investor",
    "subject"
  ]
}
```

## SEARCH / Search.Global.Repository.LETTER

```json
{
  "schemaVersion": 1,
  "code": "LETTER",
  "enabled": true,
  "displayName": "Letters",
  "displayOrder": 20,
  "icon": "Document",
  "repositoryType": "List",
  "listId": "1d77d041-7588-4d33-968b-39efb7f24a42",
  "resultType": "Letter",
  "managedProperties": {
    "subject": "MadaEmailSubject",
    "investor": "MadaInvestorLookup",
    "recordGuid": "MadaRequestGUID",
    "referenceNumber": "MadaLetterRequestNumber",
    "status": "MadaLetterStatus",
    "activityStatus": "MadaLetterActivityStatus",
    "assignee": "MadaLetterCurrentAssignee",
    "responsibleRM": "MadaLetterResponsibleRM",
    "businessDate": "MadaLetterReceivedDate",
    "dueDate": "MadaLetterDueDate",
    "category": "MadaLetterRequestCategory",
    "correspondenceGroup": "MadaCorrespondenceGroup",
    "initiative": "MadaInitiative"
  },
  "filters": [
    "investor",
    "businessDate",
    "status",
    "activityStatus",
    "assignee",
    "responsibleRM",
    "category",
    "dueDate"
  ],
  "navigation": {
    "mode": "ApplicationRecord",
    "recordKey": "ListItemID",
    "queryParameter": "letterId"
  },
  "keywordSearchFields": [
    "investor",
    "subject",
    "referenceNumber"
  ]
}
```
