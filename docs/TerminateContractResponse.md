# TerminateContractResponse

Response serializer for contract termination with hints about drafted operations.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**contractTerminated** | **boolean** | Whether the contract was terminated directly (True) or drafted (False). | [default to undefined]
**contractDraftId** | **number** | Draft queue ID if contract termination was drafted instead of executed. | [optional] [default to undefined]
**creditMemos** | [**Array&lt;TerminationCreditMemoResult&gt;**](TerminationCreditMemoResult.md) |  | [optional] [default to undefined]
**currentInvoices** | [**Array&lt;LaterInvoiceResult&gt;**](LaterInvoiceResult.md) |  | [optional] [default to undefined]
**laterInvoices** | [**Array&lt;LaterInvoiceResult&gt;**](LaterInvoiceResult.md) |  | [optional] [default to undefined]
**voidedInvoiceIds** | **Array&lt;number&gt;** | List of invoice IDs that were voided directly. | [optional] [default to undefined]
**draftedInvoiceIds** | **Array&lt;number&gt;** | List of invoice IDs that were drafted for voiding (user lacks void permission). | [optional] [default to undefined]
**creditMemoId** | **number** | ID of the credit memo created for deferred revenue when remaining revenue was reversed. | [optional] [default to undefined]
**successorCreditMemoId** | **number** | ID of the successor contract\&#39;s credit memo when a negative successor adjustment was credited. | [optional] [default to undefined]
**reversalTransactionCount** | **number** | Number of negative revenue transactions written to cancel the remaining schedule. | [optional] [default to 0]
**reversalTransactionIds** | **Array&lt;number&gt;** | Revenue transaction IDs written to cancel the remaining subscription and prepaid balances. | [optional] [default to undefined]

## Example

```typescript
import { TerminateContractResponse } from 'campfire-typescript-sdk';

const instance: TerminateContractResponse = {
    contractTerminated,
    contractDraftId,
    creditMemos,
    currentInvoices,
    laterInvoices,
    voidedInvoiceIds,
    draftedInvoiceIds,
    creditMemoId,
    successorCreditMemoId,
    reversalTransactionCount,
    reversalTransactionIds,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
