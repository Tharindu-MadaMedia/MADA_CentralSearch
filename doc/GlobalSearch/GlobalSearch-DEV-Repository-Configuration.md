# DEV Global Search repository configuration candidates

These complete values are derived from the documented Phase 2A intended DEV configuration, with the administrator-reported Letter filter correction and the approved keyword fields. The live Application_Config records were not read during this build. Before replacing either live value, the administrator must compare it with the current record and preserve any newer changes. No SharePoint configuration was changed.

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
  "listId": "1da97b9b-c8fb-438c-9fda-ecd0e18e208d",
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
  "listId": "26b8ea4d-7482-403b-b4d1-0bd6ef5011bd",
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
