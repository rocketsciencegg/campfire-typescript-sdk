# PatchedBankAccountRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**checkFieldOffsetsMm** | **any** |  | [optional] [default to undefined]
**checkAccountNumber** | **string** |  | [optional] [default to undefined]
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
**checkSignatureMaxAmount** | **number** |  | [optional] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**tagGroupIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**chartOfAccountsAccount** | **number** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedBankAccountRequest } from 'campfire-typescript-sdk';

const instance: PatchedBankAccountRequest = {
    checkFieldOffsetsMm,
    checkAccountNumber,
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
    checkSignatureMaxAmount,
    tagIds,
    tagGroupIds,
    entity,
    chartOfAccountsAccount,
    department,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
