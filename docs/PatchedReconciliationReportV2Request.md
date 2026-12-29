# PatchedReconciliationReportV2Request


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**currency** | **string** |  | [optional] [default to undefined]
**statementStartingDate** | **string** |  | [optional] [default to undefined]
**statementEndingDate** | **string** |  | [optional] [default to undefined]
**statementTransactionsStartDate** | **string** | Overrides statement_starting_date when reading statement lines. Null uses statement_starting_date. | [optional] [default to undefined]
**statementTransactionsEndDate** | **string** | Overrides statement_ending_date when reading statement lines. Null uses statement_ending_date. | [optional] [default to undefined]
**startingBalance** | **number** |  | [optional] [default to undefined]
**endingBalance** | **number** |  | [optional] [default to undefined]
**totalCreditAmount** | **number** |  | [optional] [default to undefined]
**totalDebitAmount** | **number** |  | [optional] [default to undefined]
**adjustments** | **number** |  | [optional] [default to undefined]
**reconciledOn** | **string** |  | [optional] [default to undefined]
**status** | [**Status8ecEnum**](Status8ecEnum.md) |  | [optional] [default to undefined]
**unmatchedStatementTransactions** | **any** |  | [optional] [default to undefined]
**statementRecognitionCostUsd** | **number** | Estimated USD cost of AI bank-statement parsing for this report (from summed page token usage). | [optional] [default to undefined]
**statementRecognitionInputTokens** | **number** | Sum of input tokens from statement parsing across all pages (set on finalize). | [optional] [default to undefined]
**statementRecognitionOutputTokens** | **number** | Sum of output tokens from statement parsing across all pages (set on finalize). | [optional] [default to undefined]
**statementRecognitionTokenTotal** | **number** | Input plus output tokens for this report (set on finalize). | [optional] [default to undefined]
**statementRecognitionModelName** | **string** | LLM model used for statement parsing when token totals were recorded. | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**account** | **number** |  | [optional] [default to undefined]
**matchingTask** | **number** |  | [optional] [default to undefined]
**reconciledBy** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedReconciliationReportV2Request } from 'campfire-typescript-sdk';

const instance: PatchedReconciliationReportV2Request = {
    currency,
    statementStartingDate,
    statementEndingDate,
    statementTransactionsStartDate,
    statementTransactionsEndDate,
    startingBalance,
    endingBalance,
    totalCreditAmount,
    totalDebitAmount,
    adjustments,
    reconciledOn,
    status,
    unmatchedStatementTransactions,
    statementRecognitionCostUsd,
    statementRecognitionInputTokens,
    statementRecognitionOutputTokens,
    statementRecognitionTokenTotal,
    statementRecognitionModelName,
    entity,
    account,
    matchingTask,
    reconciledBy,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
