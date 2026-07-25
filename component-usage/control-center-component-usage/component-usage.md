# Component Usage Report

Generated at: 2026-06-17T06:43:08.789Z

## Summary

| Metric | Value |
| --- | --- |
| Files scanned | 645 |
| Vue files | 31 |
| TS files | 404 |
| TSX files | 208 |
| AntD component usage | 1771 |
| AntD API/import usage | 522 |
| src/components usage | 216 |
| Unused src/components catalog entries | 0 |


## Top Ant Design Vue Components

| # | Component | Count | Top props/events | Top files |
| --- | --- | --- | --- | --- |
| 1 | FormItem | 265 | label(238), name(110), required(98), rules(49), class(27) | src/features/isv/template/NewTemplateDrawer.vue(29)<br>src/features/isv/interface/EditInterfaceDrawer.vue(15)<br>src/features/isv/connector-list/edit-connector-modal.vue(11) |
| 2 | Button | 249 | onClick(240), type(183), class(41), icon(34), disabled(33) | src/features/ai-workforce/sy-employee/components/TagManageModal.tsx(8)<br>src/features/isv/connector-v3/TemplateTable.tsx(7)<br>src/features/ai-workforce/sy-employee/pages/EmployeeEditor/features/EmployeeResumeFormSection.tsx(6) |
| 3 | Select | 221 | value(216), placeholder(197), allowClear(139), style(131), bordered(112) | src/features/customer/customer-list/index.tsx(10)<br>src/features/isv/template/NewTemplateDrawer.vue(10)<br>src/features/isv/connector-v3/TemplateTable.tsx(9) |
| 4 | SelectOption | 194 | value(191), label(35), key(34), title(2) | src/features/isv/template/NewTemplateDrawer.vue(20)<br>src/features/isv/interface/EditInterfaceDrawer.vue(19)<br>src/features/customer/customer-list/index.tsx(14) |
| 5 | Input | 155 | placeholder(149), value(148), style(41), onChange(30), allowClear(29) | src/features/isv/template/NewTemplateDrawer.vue(9)<br>src/features/isv/interface/EditInterfaceDrawer.vue(6)<br>src/features/isv/connector-list/edit-connector-modal.vue(5) |
| 6 | Form | 72 | layout(71), model(31), ref(27), class(23), rules(9) | src/features/isv/template/NewTemplateDrawer.vue(4)<br>src/features/ai-workforce/colony/AddColonyDrawer.vue(1)<br>src/features/ai-workforce/distribution/AddDistributionModal.tsx(1) |
| 7 | Radio | 70 | value(69), class(6), checked(1) | src/features/isv/connector-v3/new-connector/BasicInfo.tsx(7)<br>src/features/isv/connector-v3/new-connector/TaskConfig.vue(7)<br>src/features/isv/rpa-connector/new-connector/BasicInfo.tsx(7) |
| 8 | MenuItem | 69 | onClick(52), key(42), icon(5), class(3), onMousedown(3) | src/features/isv/template/TemplateTable.tsx(14)<br>src/features/isv/interface/InterfaceTable.tsx(8)<br>src/features/billing/HistoryBillTable.tsx(7) |
| 9 | Col | 55 | span(55), class(1) | src/features/isv/connector-v3/new-connector/BasicInfo.tsx(8)<br>src/features/isv/rpa-connector/new-connector/BasicInfo.tsx(8)<br>src/features/notification/KA/features/MessageFilter.tsx(8) |
| 10 | Table | 54 | columns(54), dataSource(54), pagination(53), size(52), scroll(38) | src/features/isv/rpa-connector/machine-management/MachineDetailDrawer.tsx(2)<br>src/features/ai-workforce/colony/ColonyTable.tsx(1)<br>src/features/ai-workforce/distribution/ChannelManage.tsx(1) |
| 11 | Tooltip | 47 | title(47), placement(3), trigger(1) | src/features/customer/customer-list/CustomerListTable.tsx(6)<br>src/features/isv/connector-v3/new-connector/TaskConfig.vue(6)<br>src/features/isv/rpa-connector/new-connector/TaskConfig.vue(6) |
| 12 | RadioGroup | 34 | value(33), onChange(12), name(8), class(6), options(2) | src/features/isv/connector-v3/new-connector/BasicInfo.tsx(3)<br>src/features/isv/connector-v3/new-connector/TaskConfig.vue(3)<br>src/features/isv/rpa-connector/new-connector/BasicInfo.tsx(3) |
| 13 | Menu | 24 | class(7), onClick(6), selectedKeys(4), mode(3), style(3) | src/features/notification/components/rich-editor/bubble-menu/indent.tsx(2)<br>src/components/AIWorkForceLayout.tsx(1)<br>src/components/Layout.tsx(1) |
| 14 | Tag | 24 | class(11), title(8), color(5), bordered(1), key(1) | src/features/isv/connector-v3/TemplateTable.tsx(8)<br>src/features/isv/connector-v3/VersionManageDrawer.tsx(4)<br>src/features/isv/rpa-connector/TemplateTable.tsx(4) |
| 15 | TabsTabPane | 22 | key(22), tab(21) | src/features/isv/rpa/index.tsx(5)<br>src/features/isv/ISVLayout.tsx(4)<br>src/features/billing/BillingManagement.tsx(3) |
| 16 | InputNumber | 17 | value(17), min(13), placeholder(12), class(8), precision(5) | src/features/billing/EditBillingRuleDrawer.tsx(5)<br>src/features/isv/template/NewTemplateDrawer.vue(2)<br>src/components/schema-form/form-item.tsx(1) |
| 17 | Popover | 17 | content(9), trigger(9), placement(8), visible(7), destroyTooltipOnHide(2) | src/features/isv/connector-v3/TemplateTable.tsx(2)<br>src/components/AIWorkForceLayout.tsx(1)<br>src/components/Layout.tsx(1) |
| 18 | Switch | 17 | checked(17), size(12), onChange(10), checkedValue(2), unCheckedValue(2) | src/features/isv/rpa-connector/machine-management/CreateInspectionDrawer.tsx(4)<br>src/features/ai-workforce/distribution/AddDistributionModal.tsx(1)<br>src/features/ai-workforce/distribution/PromotionTable.tsx(1) |
| 19 | Dropdown | 15 | overlay(15), trigger(4), placement(1) | src/features/ai-workforce/enterprise/EnterpriseTable.tsx(1)<br>src/features/billing/HistoryBillTable.tsx(1)<br>src/features/billing/PlatformBillTable.tsx(1) |
| 20 | Divider | 11 | type(10), class(5) | src/features/notification/components/rich-editor/bubble-menu/index.tsx(4)<br>src/components/schema-form/form-item.tsx(1)<br>src/features/isv/connector-v3/new-connector/NewConnectorModal.tsx(1) |
| 21 | Tabs | 11 | activeKey(6), onChange(6), defaultActiveKey(3), class(2), destroyInactiveTabPane(1) | src/features/ai-workforce/colony/ColonyManagement.tsx(1)<br>src/features/ai-workforce/enterprise/components/MarketSetting/MarketSettingForm/index.tsx(1)<br>src/features/billing/BillingManagement.tsx(1) |
| 22 | AnchorLink | 10 | href(10), title(10) | src/features/isv/connector-v3/new-connector/NewConnectorModal.tsx(5)<br>src/features/isv/rpa-connector/new-connector/NewConnectorModal.tsx(5) |
| 23 | Row | 10 | gutter(10), class(3) | src/features/ai-workforce/enterprise/EnterpriseHeader.tsx(1)<br>src/features/isv/connector-v3/new-connector/BasicInfo.tsx(1)<br>src/features/isv/connector-v3/new-connector/DataInfo.tsx(1) |
| 24 | BreadcrumbItem | 7 | class(3), onClick(3) | src/features/billing/MonthlyBill.tsx(3)<br>src/features/billing/CustomerDetail.tsx(2)<br>src/features/isv/customer-detail/ISVCustomerDetail.tsx(2) |
| 25 | Checkbox | 7 | checked(7), onChange(6), indeterminate(2), class(1), key(1) | src/components/user-select/UserList.vue(2)<br>src/features/order/saas-market/components/create-order/DailyCategorySelector.tsx(2)<br>src/components/table-batch-action/index.vue(1) |
| 26 | DatePicker | 7 | placeholder(5), value(5), valueFormat(5), class(3), format(3) | src/components/schema-form/form-item.tsx(1)<br>src/features/ai-workforce/enterprise/components/MarketSetting/MarketSettingForm/AddMarketCategory.tsx(1)<br>src/features/ai-workforce/enterprise/components/MarketSetting/MarketSettingForm/BatchUpdateTime.tsx(1) |
| 27 | DatePickerRangePicker | 7 | bordered(7), onChange(7), valueFormat(7), showTime(6), format(5) | src/features/customer/customer-list/index.tsx(2)<br>src/features/notification/KA/features/MessageFilter.tsx(2)<br>src/features/notification/SAAS/features/MessageFilter.tsx(2) |
| 28 | InputPassword | 7 | placeholder(7), value(7), autocomplete(6), onChange(1) | src/features/user-permission/changePasswordDrawer.vue(3)<br>src/features/user-permission/ChangePasswordModal.vue(2)<br>src/features/isv/template/config-forms/agent-config-form.tsx(1) |
| 29 | InputTextArea | 7 | value(7), placeholder(6), maxlength(4), onChange(3), rows(3) | src/features/ai-workforce/sy-employee/pages/EmployeeEditor/features/EmployeeResumeFormSection.tsx(3)<br>src/features/ai-workforce/distribution/ChannelManage.tsx(1)<br>src/features/ai-workforce/sy-employee/pages/EmployeeEditor/features/EmployeeBasicFormSection.tsx(1) |
| 30 | Textarea | 7 | value(7), placeholder(6), rows(5) | src/features/isv/template/NewTemplateDrawer.vue(2)<br>src/features/isv/connector-list/EmptyTableSettingModal.vue(1)<br>src/features/isv/connector-v3/new-connector/TaskConfig.vue(1) |
| 31 | TabPane | 6 | key(6), tab(6) | src/features/operation/AlarmList.tsx(4)<br>src/features/user-permission/group.tsx(2) |
| 32 | RadioButton | 5 | value(5) | src/features/isv/rpa-connector/machine-management/MachineDetailDrawer.tsx(5) |
| 33 | Slider | 5 | handleStyle(5), max(5), min(5), trackStyle(5), value(5) | src/features/isv/rpa-connector/machine-management/CreateInspectionDrawer.tsx(5) |
| 34 | Progress | 4 | percent(4), strokeColor(4), strokeWidth(4), type(3), width(3) | src/features/isv/rpa-connector/machine-management/MachineDetailDrawer.tsx(3)<br>src/features/isv/rpa-connector/machine-management/MachineTable.tsx(1) |
| 35 | Spin | 4 | spinning(3), size(1) | src/features/order/components/OperationRecords.tsx(1)<br>src/features/order/KA/components/ContractSubjectSection.tsx(1)<br>src/features/order/saas-market/components/order-detail/index.tsx(1) |
| 36 | Upload | 4 | accept(3), customRequest(2), disabled(2), maxCount(2), showUploadList(2) | src/features/ai-workforce/sy-employee/pages/EmployeeEditor/components/ImageUploadCard.tsx(2)<br>src/features/order/components/UploadPaymentProof.tsx(1)<br>src/features/order/KA/components/UploadContractAttachments.tsx(1) |
| 37 | Breadcrumb | 3 |  | src/features/billing/CustomerDetail.tsx(1)<br>src/features/billing/MonthlyBill.tsx(1)<br>src/features/isv/customer-detail/ISVCustomerDetail.tsx(1) |
| 38 | ConfigProvider | 3 | locale(3) | src/App.vue(1)<br>src/utils/open-drawer.tsx(1)<br>src/utils/open-modal.tsx(1) |
| 39 | Popconfirm | 3 | onConfirm(3), title(3) | src/features/ai-workforce/sy-employee/components/RoleManageModal.tsx(1)<br>src/features/ai-workforce/sy-employee/components/TagManageModal.tsx(1)<br>src/features/ai-workforce/sy-employee/pages/EmployeeList/features/EmployeeTable.tsx(1) |
| 40 | RangePicker | 3 | value(3), bordered(2), onChange(2), picker(2), valueFormat(2) | src/features/billing/HistoryBillTable.tsx(1)<br>src/features/billing/PlatformDetailTable.tsx(1)<br>src/features/isv/customer-detail/BindThirdPartyShopDrawer.tsx(1) |
| 41 | TimePicker | 3 | format(3), minuteStep(3), onChange(3), value(3), valueFormat(1) | src/features/isv/connector-v3/new-connector/TaskConfig.vue(1)<br>src/features/isv/rpa-connector/new-connector/TaskConfig.vue(1)<br>src/features/isv/template/config-forms/TaskSchedulingPlan.vue(1) |
| 42 | Anchor | 2 | affix(2), getCurrentAnchor(2), onClick(2) | src/features/isv/connector-v3/new-connector/NewConnectorModal.tsx(1)<br>src/features/isv/rpa-connector/new-connector/NewConnectorModal.tsx(1) |
| 43 | InputGroup | 2 | class(2), compact(2) | src/features/isv/connector-v3/new-connector/TaskConfig.vue(1)<br>src/features/isv/rpa-connector/new-connector/TaskConfig.vue(1) |
| 44 | MenuDivider | 2 |  | src/features/customer/customer-list/CustomerListTable.tsx(1)<br>src/features/notification/components/rich-editor/bubble-menu/node-type.tsx(1) |
| 45 | MenuSubMenu | 2 | key(2), title(2) | src/components/AIWorkForceLayout.tsx(1)<br>src/components/Layout.tsx(1) |
| 46 | Cascader | 1 | allowClear(1), changeOnSelect(1), displayRender(1), fieldNames(1), multiple(1) | src/features/ai-workforce/enterprise/components/MarketSetting/MarketSettingForm/AddMarketCategory.tsx(1) |
| 47 | Drawer | 1 | __spread(1), onClose(1), onUpdate:visible(1), visible(1) | src/utils/open-drawer.tsx(1) |
| 48 | Image | 1 | alt(1), class(1), src(1), width(1) | src/features/order/components/PaymentProof.tsx(1) |
| 49 | Modal | 1 | __spread(1), onCancel(1), visible(1) | src/utils/open-modal.tsx(1) |
| 50 | SelectOptGroup | 1 |  | src/components/user-select/index.vue(1) |


## Ant Design Vue API And Import Usage

| # | API/import | Count | Source | Top files |
| --- | --- | --- | --- | --- |
| 1 | message.error | 200 | ant-design-vue | src/features/ai-workforce/sy-employee/components/TagManageModal.tsx(11)<br>src/features/isv/connector-v3/new-connector/form-store.ts(10)<br>src/features/isv/rpa-connector/new-connector/form-store.ts(10) |
| 2 | message.success | 136 | ant-design-vue | src/features/notification/KA/context.tsx(6)<br>src/features/notification/SAAS/context.tsx(6)<br>src/features/ai-workforce/sy-employee/components/TagManageModal.tsx(5) |
| 3 | message | 112 | ant-design-vue | src/api/base.ts(1)<br>src/api/login-http.ts(1)<br>src/features/ai-workforce/colony/AddColonyDrawer.vue(1) |
| 4 | Modal | 29 | ant-design-vue | src/features/notification/KA/context.tsx(3)<br>src/features/notification/SAAS/context.tsx(3)<br>src/features/ai-workforce/distribution/ChannelManage.tsx(1) |
| 5 | Modal.confirm | 26 | ant-design-vue | src/features/notification/KA/context.tsx(3)<br>src/features/notification/SAAS/context.tsx(3)<br>src/features/ai-workforce/enterprise/components/MarketSetting/MarketSettingForm/SelectedCategoryTable.tsx(2) |
| 6 | message.warning | 13 | ant-design-vue | src/features/isv/rpa-connector/machine-management/CreateInspectionDrawer.tsx(5)<br>src/features/isv/rpa-connector/machine-management/LoadThresholdModal.tsx(2)<br>src/features/isv/rpa-connector/machine-management/MachineInspectionDrawer.tsx(2) |
| 7 | message.destroy | 3 | ant-design-vue | src/features/order/KA/OrderTable.tsx(1)<br>src/features/order/saas-market/OrderTable.tsx(1)<br>src/features/order/saas-sy/OrderTable.tsx(1) |
| 8 | Antd | 1 | ant-design-vue | src/app-init.ts(1) |
| 9 | message.info | 1 | ant-design-vue | src/features/user-permission/login-record.tsx(1) |
| 10 | RenderDOMFunc | 1 | ant-design-vue/es/vc-select/BaseSelect | src/features/notification/components/rich-editor/bubble-menu/format.tsx(1) |


## Top src/components Entries

| # | Name | Source | Count | Top props/events | Top files |
| --- | --- | --- | --- | --- | --- |
| 1 | SelectWithLabel | @/components/select-with-label/index.vue | 116 | label(116), class(25) | src/features/customer/customer-list/index.tsx(12)<br>src/features/isv/connector-v3/TemplateTable.tsx(7)<br>src/features/notification/KA/features/MessageFilter.tsx(7) |
| 2 | FlexibleContainer | @/components/FlexibleContainer | 52 | class(25), direction(6), key(1) | src/features/ai-workforce/distribution/DistributionManagement.tsx(3)<br>src/features/ai-workforce/enterprise/components/EnterpriseDetail.tsx(3)<br>src/features/ai-workforce/sy-employee/pages/EmployeeEditor/features/EmployeeBasicFormSection.tsx(3) |
| 3 | FooterButton | @/components/FooterButton.vue | 22 | onCancel(22), onConfirm(22), disabled(2), class(1) | src/features/ai-workforce/distribution/AddDistributionModal.tsx(1)<br>src/features/ai-workforce/enterprise/components/AssociateEnterprise.tsx(1)<br>src/features/ai-workforce/enterprise/components/CreateEnterprise/index.tsx(1) |
| 4 | TableBatchAction | @/components/table-batch-action/index.vue | 10 | checkAll(10), indeterminate(10), onCheckAllChange(10) | src/features/billing/HistoryBillTable.tsx(1)<br>src/features/billing/PlatformBillTable.tsx(1)<br>src/features/billing/PlatformDetailTable.tsx(1) |
| 5 | Avatar | @/components/Avatar.vue | 5 | size(5), userName(5), userId(3) | src/components/AIWorkForceLayout.tsx(1)<br>src/components/Layout.tsx(1)<br>src/features/operation/AlarmList.tsx(1) |
| 6 | ExternalAsset | @/components/external_asset/ExternalAsset | 4 | height(4), name(4) | src/features/isv/customer-detail/ISVCustomerDetail.tsx(2)<br>src/features/isv/rpa/MachineAllocation.tsx(1)<br>src/features/no-permission.tsx(1) |
| 7 | AIWorkForceLayout | @/components/AIWorkForceLayout | 1 |  | src/router/index.ts(1) |
| 8 | Container | src/components/FlexibleContainer/Container.tsx | 1 |  | src/components/FlexibleContainer/index.ts(1) |
| 9 | ContainerFixed | src/components/FlexibleContainer/Container.tsx | 1 |  | src/components/FlexibleContainer/index.ts(1) |
| 10 | ContainerShrink | src/components/FlexibleContainer/Container.tsx | 1 |  | src/components/FlexibleContainer/index.ts(1) |
| 11 | Layout | @/components/Layout | 1 |  | src/router/index.ts(1) |
| 12 | SchemaFormItem | @/components/schema-form/form-item | 1 | hideTypeSelector(1), label(1), maxHeight(1), onUpdate(1), schema(1) | src/features/isv/interface/ParamEdit.tsx(1) |
| 13 | UserSelect | @/components/user-select/index.vue | 1 |  | src/features/user-permission/role-member-table.tsx(1) |


## Low Frequency src/components Entries

| Name | Source | Count | Files |
| --- | --- | --- | --- |
| AIWorkForceLayout | @/components/AIWorkForceLayout | 1 | src/router/index.ts(1) |
| Container | src/components/FlexibleContainer/Container.tsx | 1 | src/components/FlexibleContainer/index.ts(1) |
| ContainerFixed | src/components/FlexibleContainer/Container.tsx | 1 | src/components/FlexibleContainer/index.ts(1) |
| ContainerShrink | src/components/FlexibleContainer/Container.tsx | 1 | src/components/FlexibleContainer/index.ts(1) |
| Layout | @/components/Layout | 1 | src/router/index.ts(1) |
| SchemaFormItem | @/components/schema-form/form-item | 1 | src/features/isv/interface/ParamEdit.tsx(1) |
| UserSelect | @/components/user-select/index.vue | 1 | src/features/user-permission/role-member-table.tsx(1) |


## Unused src/components Catalog Entries

The catalog is built from component files under `src/components`, excluding stories, demos, tests, and non-component utility/type modules.

_No data._

