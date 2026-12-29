# TerminationUsageMove


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**entryCount** | **number** |  | [default to undefined]
**totalAmount** | **number** |  | [default to undefined]
**months** | [**Array&lt;TerminationUsageMoveMonth&gt;**](TerminationUsageMoveMonth.md) |  | [default to undefined]
**destinationContractId** | **number** |  | [default to undefined]
**destinationCommitId** | **number** |  | [default to undefined]
**destinationLabel** | **string** |  | [default to undefined]
**blockingReason** | **string** |  | [default to undefined]
**closedPeriodReversals** | [**Array&lt;TerminationClosedPeriodReversal&gt;**](TerminationClosedPeriodReversal.md) |  | [default to undefined]
**reversalPostingDate** | **string** |  | [default to undefined]
**eligibleTargets** | [**Array&lt;TerminationSuccessorTarget&gt;**](TerminationSuccessorTarget.md) |  | [default to undefined]

## Example

```typescript
import { TerminationUsageMove } from 'campfire-typescript-sdk';

const instance: TerminationUsageMove = {
    entryCount,
    totalAmount,
    months,
    destinationContractId,
    destinationCommitId,
    destinationLabel,
    blockingReason,
    closedPeriodReversals,
    reversalPostingDate,
    eligibleTargets,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
