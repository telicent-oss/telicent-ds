import{a as e,b as a,r as D,F as S}from"./iframe-Ch_gnsCG.js";import{r as A,B as l}from"./UserProfileContent-CCL7T-vx.js";import{X as O}from"./XIcon-DhQrK9eW.js";import{c as E,T as F}from"./Text-B8jHrgzm.js";import{F as p}from"./FlexBox-BJDutSMa.js";import"./preload-helper-Dp1pzeXC.js";import"./Button--KO5nwFl.js";import"./clsx-B-dksMZM.js";import"./styled-DamM2wC_.js";import"./extendSxProp-D72rGJmQ.js";import"./composeClasses-fLhin0tj.js";import"./ButtonBase-DG1UtbpT.js";import"./TransitionGroupContext-B_dEIMXH.js";import"./MapToggleButtonPresentational-D5Wt9lv0.js";import"./Remove-BJ_FpR7s.js";import"./createSvgIcon-jQvEev_2.js";import"./SvgIcon-VfCCzYtR.js";import"./IconButton-BiKOvug0.js";import"./Paper-BDHHT3n0.js";import"./Box-cOpbQ4P4.js";import"./Brand-B7tZtkV8.js";import"./Typography-B6iNTG6L.js";import"./IconButton-COk3M0Pu.js";import"./LinkButton-psj_iLM7.js";import"./AppInfoRow-EoG_77M6.js";import"./_IconPopover-DGA9b9mP.js";import"./Box-MDZH71HR.js";import"./Popover-ULjQN5iI.js";import"./utils-DR4nIW9K.js";import"./index-Cq49srXN.js";import"./index-CWKYMXH0.js";import"./Modal-DtWgnX9z.js";import"./ownerDocument-DW-IO8s5.js";import"./createChainedFunction-BO_9K8Jh.js";import"./resolveComponentProps-CKbV9eso.js";import"./useSlotProps-smiAlMSi.js";import"./InfoIcon-DKOGMoWZ.js";import"./AppSettings-DqpRHjDI.js";import"./CogIcon-DdQAaDVx.js";import"./Badge-DELPLfcY.js";import"./Badge-DkqP1H0D.js";import"./Chip-C-2QKzH6.js";import"./Chip-w0-KGUJl.js";import"./Divider-DeOQ5QvR.js";import"./Divider-BPuGRIyZ.js";import"./dividerClasses-BDquPJIw.js";import"./ThemeSwitchRow-DdKw4XcK.js";import"./Skeleton-PGsgXd1O.js";import"./Skeleton-BkHcwPsY.js";import"./TextField-BJChpKjX.js";import"./useFormControl-D5hR3kNv.js";import"./FormControl-CxpSqRfu.js";import"./ListContext-lnYSCF8I.js";import"./useControlled-D60KaDGX.js";import"./FormHelperText-BpNVRTA7.js";import"./MenuItem-VROyTogz.js";import"./ExpandMoreIcon-ftmMy21R.js";import"./ListItem-Cpc_SCYr.js";import"./Toolbar-mmthiQcC.js";import"./Close-CBkRZfLQ.js";import"./Popper-D7ksOIQX.js";import"./FormControlLabel-D6vXz3Zk.js";import"./Stack-71L-peQZ.js";import"./styled-CFwM-wG-.js";import"./createStyled-B0mwuD-T.js";import"./useThemeProps-Bui2rnJM.js";import"./Edit-CfVljZTc.js";import"./SvgIcon-BLVHZGVi.js";import"./TableRow-BnPKkqwZ.js";import"./TableCell-3jyjmtIT.js";import"./TreeView-CvlAB7Pz.js";import"./useThemeProps-DiQvUMHn.js";import"./index-hst-ETRQ.js";import"./Collapse-DXoE_CLx.js";import"./Dialog-BHAESnbD.js";import"./DialogContent-D0hfn_i1.js";import"./Alert-DwjOo8wR.js";import"./useSlot-BbfbYDy6.js";import"./LinearProgress-DPo1-d9y.js";import"./LinearProgress-DDgZIZ7S.js";import"./Spinner-Buuthkr2.js";import"./CircularProgress-CDafZxyk.js";import"./TextField-CmqsBwuu.js";import"./FormControl-CWi-LfCg.js";import"./FormHelperText-CMPPi3hr.js";import"./LabeledSwitch-CcK6RRga.js";import"./Switch-CSPa8AC7.js";import"./Switch-DA6ryEJl.js";import"./RadioGroup-D8N2fHl9.js";import"./Container-Do872y0W.js";import"./ToggleButton-BfmCJdOz.js";import"./ToggleButton-uNT1rFCZ.js";import"./ToggleButtonGroup-BTDrr7iH.js";import"./MenuItem-Drdx2hMs.js";import"./Tabs-CpSmj_Fm.js";import"./AccordionSummary-BNEJSoTk.js";import"./Paper-C7jrL2uH.js";import"./ErrorFallback-CGFAz3p0.js";import"./ErrorFallbackText-Cu0Dfy32.js";import"./ErrorFallbackWrapper-KEWYcyfS.js";import"./loaderMarkup-CyHZiiTj.js";const{fn:I}=__STORYBOOK_MODULE_TEST__,Ar={title:"Surfaces/Drawer",component:A,tags:["autodocs"],parameters:{docs:{description:{component:`
A controlled side sheet for a task done beside the page: filters, details, settings. MUI's \`Drawer\` under the DS theme.

---

### The opinion

- **Controlled.** The caller owns \`open\` and \`onClose\`. Escape, a backdrop click and your close button all go through \`onClose\`, so dismissal has one path. A form inside can discard its draft there and know it ran on every dismissal.
- **\`width\`.** A width for a left or right panel, in px when a number. No more \`PaperProps={{ sx: { width } }}\`.
- **Capped at the viewport.** A temporary (modal) drawer's paper has \`maxWidth: 100vw\`, so a fixed width never runs off a narrow screen.

---

### Accessibility

- It's modal: focus moves inside when it opens, is trapped while it's open, and returns to the trigger when it closes (WCAG 2.4.3).
- Give the trigger \`aria-expanded\`, and the panel a heading and a labelled close button (WCAG 4.1.2).

---

### Defaults

- \`width\`: unset. Pass one; MUI otherwise sizes the paper to its content.
- \`maxWidth\`: \`100vw\`, on temporary drawers only. The deprecated, persistent \`InsetDrawer\` keeps its own layout.

---

### Other supported features

- Every MUI \`Drawer\` prop passes through: \`anchor\`, \`variant\`, \`PaperProps\` (your \`sx\` merges after \`width\`), \`ModalProps\`.
- The paper is a flex column, so a header and footer stay put while a \`flex: 1\` body scrolls.

---

### When & how to use it

- **Use it** for a side task with its own controls, such as a filter panel with Apply.
- **Don't use it** for a small contextual overlay; reach for \`PopOver\`.
- **Not for the map inset.** The deprecated \`InsetDrawer\` is the map's ref-driven panel, kept for existing consumers.

---

### Example

\`\`\`tsx
import { Button, Drawer, FlexBox, Text, XIcon } from "@telicent-oss/ds";

<Drawer anchor="right" width={420} open={isOpen} onClose={onClose}>
  <FlexBox direction="row" justifyContent="space-between" sx={{ px: 3, py: 2 }}>
    <Text component="h2">Refine</Text>
    <Button variant="text" aria-label="Close refine" onClick={onClose}>
      <XIcon />
    </Button>
  </FlexBox>
  <FlexBox sx={{ flex: 1, overflowY: "auto", px: 3 }}>{filters}</FlexBox>
  <FlexBox direction="row" justifyContent="flex-end" sx={{ px: 3, py: 2 }}>
    <Button variant="primary" onClick={onApply}>Apply</Button>
  </FlexBox>
</Drawer>
\`\`\`
        `}}},argTypes:{width:{control:{type:"number"},description:"Width of a left or right panel, in px when a number. Capped at the viewport.",table:{type:{summary:"number | string"}}},anchor:{control:{type:"select"},options:["left","right","top","bottom"],description:"The edge the drawer opens from."},open:{control:{type:"boolean"},description:"Controlled. The caller owns it."},onClose:{action:"closed",description:"Escape, a backdrop click, or your close button."},children:{control:!1}},args:{onClose:I()}},d=({body:r,...c})=>{const[o,h]=D.useState(!1),m=()=>h(!1);return a(S,{children:[e(l,{variant:"primary","aria-expanded":o,onClick:()=>h(!0),children:"Open drawer"}),a(A,{anchor:"right",...c,open:o,onClose:m,children:[a(p,{direction:"row",alignItems:"center",justifyContent:"space-between",sx:{px:3,py:2,borderBottom:1,borderColor:"divider"},children:[e(E,{sx:{fontSize:20},children:"Refine"}),e(l,{variant:"text","aria-label":"Close refine",onClick:m,sx:{minWidth:0},children:e(O,{})})]}),e(p,{sx:{flex:1,overflowY:"auto",px:3,py:2},children:r??e(F,{children:"Panel content"})}),e(p,{direction:"row",justifyContent:"flex-end",sx:{px:3,py:2,borderTop:1,borderColor:"divider"},children:e(l,{variant:"primary",onClick:m,children:"Apply"})})]})]})},t={args:{open:!1},parameters:{docs:{description:{story:"Opened from a button. The close button, Escape and a backdrop click all close it through `onClose`."}}},render:()=>e(d,{})},i={args:{open:!1,width:420},parameters:{docs:{description:{story:"`width={420}` from the right: the filter panel's shape."}}},render:r=>e(d,{width:r.width})},n={args:{open:!1,width:1600},parameters:{docs:{description:{story:"A width wider than the screen stops at the viewport, so the sheet never runs off a narrow window."}}},render:r=>e(d,{width:r.width})},s={args:{open:!1,width:420},parameters:{docs:{description:{story:"Long content scrolls in a `flex: 1` body between a fixed header and footer, because the paper is a flex column."}}},render:r=>e(d,{width:r.width,body:e(p,{direction:"column",gap:1,children:Array.from({length:60},(c,o)=>a(F,{children:["Filter option ",o+1]},o))})})},Fr=["Default","Width","CappedAtViewport","HeaderBodyFooter"];var f,w,u;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    open: false
  },
  parameters: {
    docs: {
      description: {
        story: "Opened from a button. The close button, Escape and a backdrop click all close it through \`onClose\`."
      }
    }
  },
  render: () => <Sheet />
}`,...(u=(w=t.parameters)==null?void 0:w.docs)==null?void 0:u.source}}};var x,g,y;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    open: false,
    width: 420
  },
  parameters: {
    docs: {
      description: {
        story: "\`width={420}\` from the right: the filter panel's shape."
      }
    }
  },
  render: args => <Sheet width={args.width} />
}`,...(y=(g=i.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var b,C,v;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    open: false,
    width: 1600
  },
  parameters: {
    docs: {
      description: {
        story: "A width wider than the screen stops at the viewport, so the sheet never runs off a narrow window."
      }
    }
  },
  render: args => <Sheet width={args.width} />
}`,...(v=(C=n.parameters)==null?void 0:C.docs)==null?void 0:v.source}}};var B,T,k;s.parameters={...s.parameters,docs:{...(B=s.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    open: false,
    width: 420
  },
  parameters: {
    docs: {
      description: {
        story: "Long content scrolls in a \`flex: 1\` body between a fixed header and footer, because the paper is a flex column."
      }
    }
  },
  render: args => <Sheet width={args.width} body={<FlexBox direction="column" gap={1}>
          {Array.from({
      length: 60
    }, (_, i) => <Text key={i}>Filter option {i + 1}</Text>)}
        </FlexBox>} />
}`,...(k=(T=s.parameters)==null?void 0:T.docs)==null?void 0:k.source}}};export{n as CappedAtViewport,t as Default,s as HeaderBodyFooter,i as Width,Fr as __namedExportsOrder,Ar as default};
