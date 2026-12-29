# CoaApiIntercompanyJournalEntryBalanceCreateRequestTransactionsInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**settlements** | [**Array&lt;CoaApiIntercompanyJournalEntryBalanceCreateRequestTransactionsInnerSettlementsInner&gt;**](CoaApiIntercompanyJournalEntryBalanceCreateRequestTransactionsInnerSettlementsInner.md) | Open intercompany lines this line settles, for customers with intercompany settlement links enabled. The line\&#39;s book amount becomes the book value of the amounts settled, each at the settled line\&#39;s own rate. When the entity\&#39;s lines in this currency balance in native amount, as with cash received in the same currency, the difference from the journal\&#39;s rate is returned as a realized gain or loss line; otherwise it stays in that currency\&#39;s balancing line, which has no account, for the caller to map. The applied amounts must add up to the line\&#39;s amount, checked after rounding the line\&#39;s amount and each applied amount to cents. Returned with each entry\&#39;s book_relieved. | [optional] [default to undefined]

## Example

```typescript
import { CoaApiIntercompanyJournalEntryBalanceCreateRequestTransactionsInner } from 'campfire-typescript-sdk';

const instance: CoaApiIntercompanyJournalEntryBalanceCreateRequestTransactionsInner = {
    settlements,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
