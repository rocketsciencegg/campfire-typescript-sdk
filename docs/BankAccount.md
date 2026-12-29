# BankAccount


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [readonly] [default to undefined]
**isDeleted** | **boolean** |  | [optional] [readonly] [default to false]
**deletedAt** | **string** |  | [readonly] [default to undefined]
**entityName** | **string** |  | [readonly] [default to undefined]
**departmentName** | **string** |  | [optional] [readonly] [default to undefined]
**chartOfAccountsAccountName** | **string** |  | [readonly] [default to undefined]
**accountType** | **string** |  | [optional] [readonly] [default to undefined]
**accountSubtype** | **string** |  | [optional] [readonly] [default to undefined]
**accountCashflowClassification** | **string** |  | [optional] [readonly] [default to undefined]
**typeName** | **string** |  | [readonly] [default to undefined]
**subtypeName** | **string** |  | [readonly] [default to undefined]
**cashflowClassificationName** | **string** |  | [readonly] [default to undefined]
**isDisconnected** | **boolean** |  | [optional] [readonly] [default to false]
**inCashTotal** | **boolean** |  | [optional] [readonly] [default to false]
**checkFieldOffsetsMm** | **any** |  | [optional] [default to undefined]
**hasCheckSignature** | **boolean** |  | [readonly] [default to undefined]
**accountId** | **string** |  | [readonly] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**externalAccountId** | **string** |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**nickname** | **string** |  | [optional] [default to undefined]
**status** | **string** |  | [optional] [default to undefined]
**type** | [**BankAccountTypeEnum**](BankAccountTypeEnum.md) |  | [optional] [default to undefined]
**availableBalance** | **number** |  | [optional] [default to undefined]
**currentBalance** | **number** |  | [optional] [default to undefined]
**institutionId** | **string** |  | [optional] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**abaRoutingNumber** | **string** | ABA routing number (9 digits) for US bank accounts | [optional] [default to undefined]
**swiftBic** | **string** | SWIFT BIC code (8 or 11 characters) for international accounts | [optional] [default to undefined]
**checkPrintEnabled** | **boolean** |  | [optional] [default to undefined]
**checkStockLayout** | [**CheckStockLayoutEnum**](CheckStockLayoutEnum.md) |  | [optional] [default to undefined]
**checkOffsetXMm** | **number** |  | [optional] [default to undefined]
**checkOffsetYMm** | **number** |  | [optional] [default to undefined]
**checkPrintPayeeAddress** | **boolean** |  | [optional] [default to undefined]
**checkPrintCompanyBlock** | **boolean** |  | [optional] [default to undefined]
**checkStockPrenumbered** | **boolean** |  | [optional] [default to undefined]
**checkPrintCurrencySymbol** | **boolean** |  | [optional] [default to undefined]
**checkPrintNumber** | **boolean** |  | [optional] [default to undefined]
**checkStockBlank** | **boolean** |  | [optional] [default to undefined]
**checkBankName** | **string** |  | [optional] [default to undefined]
**checkBankAddress** | **string** |  | [optional] [default to undefined]
**checkFractionalRoutingNumber** | **string** |  | [optional] [default to undefined]
**checkAccountNumberLast4** | **string** |  | [readonly] [default to undefined]
**checkAccountNumberFingerprint** | **string** |  | [readonly] [default to undefined]
**checkSignatureMaxAmount** | **number** |  | [optional] [default to undefined]
**createdAt** | **string** |  | [readonly] [default to undefined]
**lastModifiedAt** | **string** |  | [readonly] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**tagGroupIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**entity** | **number** |  | [default to undefined]
**chartOfAccountsAccount** | **number** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]
**tags** | **Array&lt;number&gt;** |  | [readonly] [default to undefined]

## Example

```typescript
import { BankAccount } from 'campfire-typescript-sdk';

const instance: BankAccount = {
    id,
    isDeleted,
    deletedAt,
    entityName,
    departmentName,
    chartOfAccountsAccountName,
    accountType,
    accountSubtype,
    accountCashflowClassification,
    typeName,
    subtypeName,
    cashflowClassificationName,
    isDisconnected,
    inCashTotal,
    checkFieldOffsetsMm,
    hasCheckSignature,
    accountId,
    currency,
    externalAccountId,
    name,
    nickname,
    status,
    type,
    availableBalance,
    currentBalance,
    institutionId,
    source,
    abaRoutingNumber,
    swiftBic,
    checkPrintEnabled,
    checkStockLayout,
    checkOffsetXMm,
    checkOffsetYMm,
    checkPrintPayeeAddress,
    checkPrintCompanyBlock,
    checkStockPrenumbered,
    checkPrintCurrencySymbol,
    checkPrintNumber,
    checkStockBlank,
    checkBankName,
    checkBankAddress,
    checkFractionalRoutingNumber,
    checkAccountNumberLast4,
    checkAccountNumberFingerprint,
    checkSignatureMaxAmount,
    createdAt,
    lastModifiedAt,
    tagIds,
    tagGroupIds,
    entity,
    chartOfAccountsAccount,
    department,
    tags,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
