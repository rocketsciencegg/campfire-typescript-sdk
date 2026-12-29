# TransactionMergeProposeResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status** | [**ProposalStatusEnum**](ProposalStatusEnum.md) |  | [default to undefined]
**skippedReason** | **string** |  | [optional] [default to undefined]
**autoMergeSuggestionId** | **number** |  | [default to undefined]
**transactionMatchId** | **number** |  | [default to undefined]
**autoApplied** | **boolean** |  | [default to undefined]

## Example

```typescript
import { TransactionMergeProposeResponse } from 'campfire-typescript-sdk';

const instance: TransactionMergeProposeResponse = {
    status,
    skippedReason,
    autoMergeSuggestionId,
    transactionMatchId,
    autoApplied,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
