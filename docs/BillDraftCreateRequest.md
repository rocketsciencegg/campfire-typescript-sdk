# BillDraftCreateRequest

UI-upload create shape. ``source_file`` must be an already-uploaded File row.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**source** | [**BillDraftCreateSourceEnum**](BillDraftCreateSourceEnum.md) |  | [default to undefined]
**sourceFile** | **number** |  | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { BillDraftCreateRequest } from 'campfire-typescript-sdk';

const instance: BillDraftCreateRequest = {
    source,
    sourceFile,
    entity,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
