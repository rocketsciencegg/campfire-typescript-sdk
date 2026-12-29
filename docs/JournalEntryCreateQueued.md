# JournalEntryCreateQueued


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**activityId** | **number** |  | [default to undefined]
**status** | [**DraftQueueStatusEnum**](DraftQueueStatusEnum.md) |  | [default to undefined]
**id** | **number** |  | [readonly] [default to undefined]
**app** | **string** |  | [readonly] [default to undefined]
**model** | **string** |  | [readonly] [default to undefined]
**parentApp** | **string** |  | [readonly] [default to undefined]
**parentModel** | **string** |  | [readonly] [default to undefined]
**createdByName** | **string** |  | [optional] [readonly] [default to undefined]
**createdByEmail** | **string** |  | [optional] [readonly] [default to undefined]
**approvedByName** | **string** |  | [optional] [readonly] [default to undefined]
**rejectedByName** | **string** |  | [optional] [readonly] [default to undefined]
**attachments** | **Array&lt;any&gt;** |  | [readonly] [default to undefined]
**chatUuid** | **string** |  | [readonly] [default to undefined]
**transactionMatchId** | **number** |  | [optional] [default to undefined]
**createdAt** | **string** |  | [readonly] [default to undefined]
**lastModifiedAt** | **string** |  | [readonly] [default to undefined]
**notes** | **string** |  | [optional] [default to undefined]
**approvedAt** | **string** |  | [readonly] [default to undefined]
**rejectedAt** | **string** |  | [readonly] [default to undefined]
**rejectedReason** | **string** |  | [optional] [default to undefined]
**reason** | **string** |  | [readonly] [default to undefined]
**actor** | **string** |  | [readonly] [default to undefined]
**objectId** | **number** |  | [optional] [default to undefined]
**parentObjectId** | **number** |  | [optional] [default to undefined]
**operation** | [**OperationEnum**](OperationEnum.md) |  | [optional] [default to undefined]
**oldPayload** | **any** |  | [optional] [default to undefined]
**newPayload** | **any** |  | [optional] [default to undefined]
**entityIds** | **Array&lt;number&gt;** |  | [readonly] [default to undefined]
**departmentIds** | **Array&lt;number&gt;** |  | [readonly] [default to undefined]
**auditTagIds** | **Array&lt;number&gt;** |  | [readonly] [default to undefined]
**auditTagGroupIds** | **Array&lt;number&gt;** |  | [readonly] [default to undefined]
**approverIds** | **Array&lt;number&gt;** |  | [readonly] [default to undefined]
**createdBy** | **number** |  | [readonly] [default to undefined]
**approvedBy** | **number** |  | [readonly] [default to undefined]
**rejectedBy** | **number** |  | [readonly] [default to undefined]
**contentType** | **number** |  | [readonly] [default to undefined]
**parentContentType** | **number** |  | [readonly] [default to undefined]
**parentDraftQueue** | **number** |  | [optional] [default to undefined]
**workflow** | **number** |  | [optional] [default to undefined]
**chat** | **number** |  | [optional] [default to undefined]
**activity** | **number** |  | [readonly] [default to undefined]

## Example

```typescript
import { JournalEntryCreateQueued } from 'campfire-typescript-sdk';

const instance: JournalEntryCreateQueued = {
    activityId,
    status,
    id,
    app,
    model,
    parentApp,
    parentModel,
    createdByName,
    createdByEmail,
    approvedByName,
    rejectedByName,
    attachments,
    chatUuid,
    transactionMatchId,
    createdAt,
    lastModifiedAt,
    notes,
    approvedAt,
    rejectedAt,
    rejectedReason,
    reason,
    actor,
    objectId,
    parentObjectId,
    operation,
    oldPayload,
    newPayload,
    entityIds,
    departmentIds,
    auditTagIds,
    auditTagGroupIds,
    approverIds,
    createdBy,
    approvedBy,
    rejectedBy,
    contentType,
    parentContentType,
    parentDraftQueue,
    workflow,
    chat,
    activity,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
