# CashOperatingTransactionRow

One cash operating line, with a `tag_group_<id>` and `tag_group_<id>_name` key for each tag group.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | [**CashOperatingTransactionRowTypeEnum**](CashOperatingTransactionRowTypeEnum.md) |  | [default to undefined]
**postedAt** | **string** | ISO date of the journal or payment. | [default to undefined]
**id** | **number** |  | [default to undefined]
**journal** | **number** |  | [default to undefined]
**journalOrder** | **string** |  | [default to undefined]
**bankDescription** | **string** |  | [default to undefined]
**invoice** | **number** | invoice_payment rows only. | [optional] [default to undefined]
**invoiceNumber** | **string** | invoice_payment rows only. | [optional] [default to undefined]
**productName** | **string** | invoice_payment rows only. | [optional] [default to undefined]
**bill** | **number** | bill_payment rows only. | [optional] [default to undefined]
**billNumber** | **string** | bill_payment rows only. | [optional] [default to undefined]
**vendor** | **number** |  | [default to undefined]
**vendorName** | **string** |  | [default to undefined]
**department** | **number** |  | [default to undefined]
**departmentName** | **string** |  | [default to undefined]
**tags** | [**Array&lt;CashOperatingTransactionTag&gt;**](CashOperatingTransactionTag.md) |  | [default to undefined]
**account** | **number** |  | [default to undefined]
**accountName** | **string** |  | [default to undefined]
**accountType** | **string** |  | [default to undefined]
**debitAmount** | **number** |  | [default to undefined]
**creditAmount** | **number** |  | [default to undefined]
**entity** | **number** |  | [default to undefined]
**entityName** | **string** |  | [default to undefined]
**currency** | **string** |  | [default to undefined]

## Example

```typescript
import { CashOperatingTransactionRow } from 'campfire-typescript-sdk';

const instance: CashOperatingTransactionRow = {
    type,
    postedAt,
    id,
    journal,
    journalOrder,
    bankDescription,
    invoice,
    invoiceNumber,
    productName,
    bill,
    billNumber,
    vendor,
    vendorName,
    department,
    departmentName,
    tags,
    account,
    accountName,
    accountType,
    debitAmount,
    creditAmount,
    entity,
    entityName,
    currency,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
