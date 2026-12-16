import{a as y}from"./iframe-Ch_gnsCG.js";import{C as f}from"./UserProfileContent-CCL7T-vx.js";import{B as x}from"./Box-cOpbQ4P4.js";import"./preload-helper-Dp1pzeXC.js";import"./Button--KO5nwFl.js";import"./clsx-B-dksMZM.js";import"./styled-DamM2wC_.js";import"./extendSxProp-D72rGJmQ.js";import"./composeClasses-fLhin0tj.js";import"./ButtonBase-DG1UtbpT.js";import"./TransitionGroupContext-B_dEIMXH.js";import"./MapToggleButtonPresentational-D5Wt9lv0.js";import"./Remove-BJ_FpR7s.js";import"./createSvgIcon-jQvEev_2.js";import"./SvgIcon-VfCCzYtR.js";import"./IconButton-BiKOvug0.js";import"./Paper-BDHHT3n0.js";import"./XIcon-DhQrK9eW.js";import"./Stack-71L-peQZ.js";import"./styled-CFwM-wG-.js";import"./createStyled-B0mwuD-T.js";import"./useThemeProps-Bui2rnJM.js";import"./Typography-B6iNTG6L.js";import"./Box-MDZH71HR.js";import"./Container-Do872y0W.js";import"./FlexBox-BJDutSMa.js";import"./Brand-B7tZtkV8.js";import"./IconButton-COk3M0Pu.js";import"./LinkButton-psj_iLM7.js";import"./AppInfoRow-EoG_77M6.js";import"./_IconPopover-DGA9b9mP.js";import"./Popover-ULjQN5iI.js";import"./utils-DR4nIW9K.js";import"./index-Cq49srXN.js";import"./index-CWKYMXH0.js";import"./Modal-DtWgnX9z.js";import"./ownerDocument-DW-IO8s5.js";import"./createChainedFunction-BO_9K8Jh.js";import"./resolveComponentProps-CKbV9eso.js";import"./useSlotProps-smiAlMSi.js";import"./InfoIcon-DKOGMoWZ.js";import"./Text-B8jHrgzm.js";import"./AppSettings-DqpRHjDI.js";import"./CogIcon-DdQAaDVx.js";import"./Badge-DELPLfcY.js";import"./Badge-DkqP1H0D.js";import"./Chip-C-2QKzH6.js";import"./Chip-w0-KGUJl.js";import"./Divider-DeOQ5QvR.js";import"./Divider-BPuGRIyZ.js";import"./dividerClasses-BDquPJIw.js";import"./ThemeSwitchRow-DdKw4XcK.js";import"./Skeleton-PGsgXd1O.js";import"./Skeleton-BkHcwPsY.js";import"./TextField-BJChpKjX.js";import"./useFormControl-D5hR3kNv.js";import"./FormControl-CxpSqRfu.js";import"./ListContext-lnYSCF8I.js";import"./useControlled-D60KaDGX.js";import"./FormHelperText-BpNVRTA7.js";import"./MenuItem-VROyTogz.js";import"./ExpandMoreIcon-ftmMy21R.js";import"./ListItem-Cpc_SCYr.js";import"./Toolbar-mmthiQcC.js";import"./Close-CBkRZfLQ.js";import"./Popper-D7ksOIQX.js";import"./FormControlLabel-D6vXz3Zk.js";import"./Edit-CfVljZTc.js";import"./SvgIcon-BLVHZGVi.js";import"./TableRow-BnPKkqwZ.js";import"./TableCell-3jyjmtIT.js";import"./TreeView-CvlAB7Pz.js";import"./useThemeProps-DiQvUMHn.js";import"./index-hst-ETRQ.js";import"./Collapse-DXoE_CLx.js";import"./Dialog-BHAESnbD.js";import"./DialogContent-D0hfn_i1.js";import"./Alert-DwjOo8wR.js";import"./useSlot-BbfbYDy6.js";import"./LinearProgress-DPo1-d9y.js";import"./LinearProgress-DDgZIZ7S.js";import"./Spinner-Buuthkr2.js";import"./CircularProgress-CDafZxyk.js";import"./TextField-CmqsBwuu.js";import"./FormControl-CWi-LfCg.js";import"./FormHelperText-CMPPi3hr.js";import"./LabeledSwitch-CcK6RRga.js";import"./Switch-CSPa8AC7.js";import"./Switch-DA6ryEJl.js";import"./RadioGroup-D8N2fHl9.js";import"./ToggleButton-BfmCJdOz.js";import"./ToggleButton-uNT1rFCZ.js";import"./ToggleButtonGroup-BTDrr7iH.js";import"./MenuItem-Drdx2hMs.js";import"./Tabs-CpSmj_Fm.js";import"./AccordionSummary-BNEJSoTk.js";import"./Paper-C7jrL2uH.js";import"./ErrorFallback-CGFAz3p0.js";import"./ErrorFallbackText-Cu0Dfy32.js";import"./ErrorFallbackWrapper-KEWYcyfS.js";import"./loaderMarkup-CyHZiiTj.js";const ht={title:"Buttons/CopyToClipboard",component:f,tags:["autodocs"],parameters:{docs:{description:{component:`
A versatile 'Copy to Clipboard' button component built on top of Mui's \`Button\` and FontAwesome icons. It allows users to copy text to their clipboard and provides immediate visual feedback by changing the icon from a 'copy' icon to a 'check' icon.

By default, the icon inherits the app's primary color. However, this color can easily be customized by passing a different color through the \`sx\` prop.

## The component supports the following use cases:
- **Controlled mode:** Use the \`text\` props to define the content that will be copied to the clipboard.
- **Icon Feedback:** The button dynamically changes the icon from a copy icon to a checkmark once the content is successfully copied to the clipboard.
- **Failure State:** This include a failure state that can be done by passing \`testFailure\` as a prop. 
- **Custom Success Message:** use \`successMsg\` prop to define a custom messsage that will be displayed on the tooltip on success.

---

### When & How to use it
- **Copying Links or Text:** Use this button in scenarios where users need to copy text or links to their clipboard (e.g., sharing URLs, copying ids).

Example usage:

\`\`\`jsx
<CopyToClipboard 
  text="http://example.com"
  ariaLabel="Copy URL button"
/>
\`\`\`
`}},id:"copy-to-clipboard-default",ariaLabel:"copy uri"},decorators:g=>y(x,{sx:{margin:"auto"},children:g()})},o={args:{text:"this is a default example string",ariaLabel:"Copy to clipboard button"}},t={args:{text:"Hooray!",successMsg:"Hooray!!"},parameters:{docs:{description:{story:"You can customise the tooltip to display a different message when the copy to clipboard is successful just pass a string to `successMsg`"}}}},r={args:{text:"Text for clipboard via WithCustomStyle",ariaLabel:"Copy to clipboard button with white color",sx:{color:"fuchsia",backgroundColor:"darkslategrey"}}},e={args:{testFailure:!0,text:"This will fail"},parameters:{docs:{description:{story:"You can see below how the tooltip would render in case of an error."}}}},bt=["Default","CustomSuccessMessage","CustomStyle","Error"];var i,s,p;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    text: "this is a default example string",
    ariaLabel: "Copy to clipboard button"
  }
}`,...(p=(s=o.parameters)==null?void 0:s.docs)==null?void 0:p.source}}};var a,m,c;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: {
    text: "Hooray!",
    successMsg: "Hooray!!"
  },
  parameters: {
    docs: {
      description: {
        story: "You can customise the tooltip to display a different message when the copy to clipboard is successful just pass a string to \`successMsg\`"
      }
    }
  }
}`,...(c=(m=t.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};var n,l,u;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    text: "Text for clipboard via WithCustomStyle",
    ariaLabel: "Copy to clipboard button with white color",
    sx: {
      color: "fuchsia",
      backgroundColor: "darkslategrey"
    }
  }
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,h,b;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    testFailure: true,
    text: "This will fail"
  },
  parameters: {
    docs: {
      description: {
        story: "You can see below how the tooltip would render in case of an error."
      }
    }
  }
}`,...(b=(h=e.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};export{r as CustomStyle,t as CustomSuccessMessage,o as Default,e as Error,bt as __namedExportsOrder,ht as default};
