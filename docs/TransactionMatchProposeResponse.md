# TransactionMatchProposeResponse

`transaction_match_id` and `auto_applied` are absent when `status` is `skipped`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status** | [**ProposalStatusEnum**](ProposalStatusEnum.md) |  | [default to undefined]
**transactionMatchId** | **number** |  | [optional] [default to undefined]
**transactionMatchIds** | **Array&lt;number&gt;** |  | [default to undefined]
**results** | [**Array&lt;TransactionMatchProposeSkippedItem&gt;**](TransactionMatchProposeSkippedItem.md) |  | [default to undefined]
**autoApplied** | **boolean** |  | [optional] [default to undefined]

## Example

```typescript
import { TransactionMatchProposeResponse } from 'campfire-typescript-sdk';

const instance: TransactionMatchProposeResponse = {
    status,
    transactionMatchId,
    transactionMatchIds,
    results,
    autoApplied,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
