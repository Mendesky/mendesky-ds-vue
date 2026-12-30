import{v as Ae}from"./v4-CtRu48qb.js";import{d as _e,w as q,p as f,b as m,q as D,F as Be,G as Ce,C as Oe,n as A,t as xe,f as Y,A as Ne,k as p,K as Le,B as ze,e as We,u as Ke,s as ee,g as te,T as qe,l as h,E as Ye}from"./vue.esm-bundler-DJWZmhoI.js";import{_ as ae}from"./DsIcon-C8y-pfEi.js";import{v as je,i as Fe,p as $e}from"./error-tooltip-DqEFUPYO.js";import"./pdf-render.util-P7DRlDqo.js";import"./_commonjsHelpers-Bx2EM-6T.js";const Ue={class:"panel"},Ge={class:"panel-scroll"},Xe=["disabled","onClick"],He={key:0,class:"panel-empty"},Se=_e({__name:"DsSelectPanel",props:{options:{default:()=>[]},activeIndex:{default:-1},width:{default:0}},emits:["optionSelected"],setup(t,{emit:a}){const l=t,s=a,c=p([]);q(()=>l.activeIndex,r=>{r>=0&&setTimeout(()=>{var i;return(i=c.value[r])==null?void 0:i.scrollIntoView({block:"nearest"})})},{immediate:!0});function u(r){r.disabled||s("optionSelected",r.value)}return(r,i)=>(f(),m("div",{class:"ds-select-panel",style:Ne({position:"fixed",minWidth:`${t.width}px`,maxWidth:t.width?`${t.width}px`:void 0})},[D("div",Ue,[D("div",Ge,[(f(!0),m(Be,null,Ce(t.options,(o,v)=>(f(),m("button",{key:v,ref_for:!0,ref_key:"optionEls",ref:c,class:A(["panel-option",{"panel-option--disabled":o.disabled,"panel-option--active":v===t.activeIndex}]),type:"button",disabled:o.disabled,onMousedown:i[0]||(i[0]=Oe(()=>{},["prevent"])),onClick:d=>u(o)},xe(o.label),43,Xe))),128)),t.options.length===0?(f(),m("div",He,"無符合結果")):Y("",!0)]),i[1]||(i[1]=D("div",{class:"panel-inset-border"},null,-1))])],4))}});Se.__docgenInfo={exportName:"default",displayName:"DsSelectPanel",description:"",tags:{},props:[{name:"options",required:!1,type:{name:"Array",elements:[{name:"SelectOption"}]},defaultValue:{func:!1,value:"() => []"}},{name:"activeIndex",required:!1,type:{name:"number"},defaultValue:{func:!1,value:"-1"}},{name:"width",description:"min-width／max-width 對齊觸發框寬度（px）；0 表示還沒量到，不設寬度",required:!1,type:{name:"number"},defaultValue:{func:!1,value:"0"}}],events:[{name:"optionSelected",type:{names:["unknown"]}}],sourceFiles:["/home/runner/work/mendesky-ds-vue/mendesky-ds-vue/src/components/select/DsSelectPanel.vue"]};const Je={class:"ds-select"},Qe={class:"select-box"},Ze=["tabindex","aria-expanded","aria-disabled"],et=["placeholder","value","disabled"],tt={class:"select-suffix"};function at(t,a){if(t===a)return!0;if(t.length!==a.length)return!1;for(let l=0;l<t.length;l++)if(t[l].value!==a[l].value||t[l].label!==a[l].label||t[l].disabled!==a[l].disabled)return!1;return!0}const j=_e({__name:"DsSelect",props:{modelValue:{default:void 0},options:{default:()=>[]},placeholder:{default:"請選擇"},errorMessage:{default:""},size:{default:"M"},errorPosition:{default:"bottom"},searchable:{type:Boolean,default:!1},clearable:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(t,{expose:a,emit:l}){const s=t,c=l,u=Le(s.options??[]);q(()=>s.options,e=>{const n=e??[];at(u.value,n)||(u.value=n)});const r=p(s.modelValue??null);q(()=>s.modelValue,e=>r.value=e??null);const i=h(()=>s.disabled),o=p(!1),v=p(""),d=p(-1),_=p(!1),S=p(0),g=p(null),b=p(null),w=p(null),$=p(null),C=h(()=>{var e;return((e=u.value.find(n=>n.value===r.value))==null?void 0:e.label)??""}),k=h(()=>r.value!==null&&r.value!==void 0),Te=h(()=>!!s.errorMessage),De=h(()=>o.value?v.value:C.value),ke=h(()=>o.value&&C.value||s.placeholder),E=h(()=>{const e=v.value.trim().toLowerCase();return e?u.value.filter(n=>n.label.toLowerCase().includes(e)):u.value}),N=()=>s.searchable?b.value:w.value;function L(e){r.value=e,c("update:modelValue",e)}function Ve(e){e.preventDefault(),e.stopPropagation(),L(null)}function Pe(e){e.stopPropagation()}function Re(){i.value||(o.value?y():O())}function U(){_.value=!0}function G(){_.value=!1}function Ie(e){v.value=e.target.value,o.value||O(),d.value=-1}let z=!1;function X(e){var n;if(Fe(e)){(["Escape","Enter"].includes(e.key)||["Escape","Enter","NumpadEnter"].includes(e.code))&&e.stopPropagation();return}switch(e.key){case"ArrowDown":e.preventDefault(),o.value?H(1):(O(),d.value===-1&&(d.value=0));break;case"ArrowUp":e.preventDefault(),o.value?H(-1):(O(),d.value===-1&&(d.value=E.value.length-1));break;case"Enter":case" ":if(e.key===" "&&s.searchable&&o.value){e.repeat&&z?e.preventDefault():z=!1;break}if(e.repeat){e.preventDefault(),e.stopPropagation();break}o.value?(e.preventDefault(),e.stopPropagation(),J()):i.value||(e.preventDefault(),e.stopPropagation(),O(),z=e.key===" ",d.value===-1&&(d.value=0));break;case"Tab":o.value&&J();break;case"Escape":o.value&&e.stopPropagation(),y(),(n=N())==null||n.blur();break}}function H(e){var Z;const n=E.value;if(n.length===0)return;const T=d.value;let x=T===-1?e===1?0:n.length-1:(T+e+n.length)%n.length,Q=0;for(;(Z=n[x])!=null&&Z.disabled&&Q<n.length;)x=(x+e+n.length)%n.length,Q++;d.value=x}function J(){const e=d.value,n=E.value;e>=0&&e<n.length&&!n[e].disabled&&L(n[e].value),y()}function Me(e){var n;L(e),y(),(n=N())==null||n.focus()}let W=null;function O(){var e;o.value||i.value||!g.value||(S.value=g.value.getBoundingClientRect().width,d.value=E.value.findIndex(n=>n.value===r.value),o.value=!0,(e=N())==null||e.focus(),Ye(()=>{var T;const n=(T=$.value)==null?void 0:T.$el;!o.value||!n||!g.value||(W=$e.attach(g.value,n,{placement:"bottom-start",gap:4,trackScroll:!0,scrollContainerStrategy:"document",closeOnClickOutside:!0,closeOnEscape:!1,onClose:x=>{x!=="manual"&&y()}}))}))}function y(){if(!o.value)return;const e=W;W=null,e==null||e.detach(),v.value="",d.value=-1,o.value=!1}return ze(y),a({open:O,close:y}),(e,n)=>(f(),m("span",Je,[We((f(),m("div",{ref_key:"triggerWrap",ref:g,class:A(["select-wrap",{"select-wrap--m":t.size==="M","select-wrap--s":t.size==="S","select-wrap--open":o.value,"select-wrap--focused":_.value&&!o.value&&!i.value,"select-wrap--actived":k.value&&!o.value,"select-wrap--error":Te.value,"select-wrap--disabled":i.value}]),onClick:Re,onPointerdown:Pe},[D("div",Qe,[t.searchable?(f(),m("input",{key:1,ref_key:"triggerInput",ref:b,class:"select-field",type:"text",autocomplete:"off",placeholder:ke.value,value:De.value,disabled:i.value,onFocus:U,onBlur:G,onInput:Ie,onKeydown:X},null,40,et)):(f(),m("div",{key:0,ref_key:"triggerDiv",ref:w,class:A(["select-field select-field--readonly",{"select-field--placeholder":!k.value}]),tabindex:i.value?void 0:0,role:"combobox","aria-expanded":o.value,"aria-disabled":i.value||void 0,onFocus:U,onBlur:G,onKeydown:X},xe(k.value?C.value:t.placeholder),43,Ze)),D("div",tt,[t.clearable&&k.value&&!i.value?(f(),m("button",{key:0,type:"button",class:"select-clear","data-testid":"select-clear",tabindex:"-1","aria-label":"清除",onMousedown:Ve,onClick:n[0]||(n[0]=Oe(()=>{},["stop"]))},[ee(ae,{name:"No-X-Cancel",size:"16"})],32)):Y("",!0),ee(ae,{name:"DownArrow",size:"16",class:A(["select-arrow",{"select-arrow--open":o.value}]),style:{color:"var(--text/disabled)"}},null,8,["class"])])])],34)),[[Ke(je),{message:t.errorMessage,position:t.errorPosition,disabled:i.value}]]),(f(),te(qe,{to:"body"},[o.value?(f(),te(Se,{key:0,ref_key:"panel",ref:$,options:E.value,"active-index":d.value,width:S.value,onOptionSelected:Me},null,8,["options","active-index","width"])):Y("",!0)]))]))}});j.__docgenInfo={exportName:"default",displayName:"DsSelect",description:"",tags:{},expose:[{name:"open"},{name:"close"}],props:[{name:"modelValue",required:!1,type:{name:"unknown"},defaultValue:{func:!1,value:"undefined"}},{name:"options",required:!1,type:{name:"Array",elements:[{name:"SelectOption"}]},defaultValue:{func:!1,value:"() => []"}},{name:"placeholder",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'請選擇'"}},{name:"errorMessage",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"size",required:!1,type:{name:"union",elements:[{name:'"S"'},{name:'"M"'},{name:'"L"'}]},defaultValue:{func:!1,value:"'M'"}},{name:"errorPosition",required:!1,type:{name:"union",elements:[{name:'"top"'},{name:'"bottom"'}]},defaultValue:{func:!1,value:"'bottom'"}},{name:"searchable",description:"可輸入文字過濾選項（會叫出手機鍵盤，需要時才開）",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"clearable",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"disabled",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}}],events:[{name:"update:modelValue",type:{names:["unknown"]}}],sourceFiles:["/home/runner/work/mendesky-ds-vue/mendesky-ds-vue/src/components/select/DsSelect.vue"]};const{addons:lt}=__STORYBOOK_MODULE_PREVIEW_API__,{ImplicitActionsDuringRendering:nt}=__STORYBOOK_MODULE_CORE_EVENTS_PREVIEW_ERRORS__,{global:le}=__STORYBOOK_MODULE_GLOBAL__;var st=Object.defineProperty,ot=(t,a)=>{for(var l in a)st(t,l,{get:a[l],enumerable:!0})},rt="storybook/actions",it=`${rt}/action-event`,ut={depth:10,clearOnStoryChange:!0,limit:50},we=(t,a)=>{let l=Object.getPrototypeOf(t);return!l||a(l)?l:we(l,a)},ct=t=>!!(typeof t=="object"&&t&&we(t,a=>/^Synthetic(?:Base)?Event$/.test(a.constructor.name))&&typeof t.persist=="function"),dt=t=>{if(ct(t)){let a=Object.create(t.constructor.prototype,Object.getOwnPropertyDescriptors(t));a.persist();let l=Object.getOwnPropertyDescriptor(a,"view"),s=l==null?void 0:l.value;return typeof s=="object"&&(s==null?void 0:s.constructor.name)==="Window"&&Object.defineProperty(a,"view",{...l,value:Object.create(s.constructor.prototype)}),a}return t},pt=()=>typeof crypto=="object"&&typeof crypto.getRandomValues=="function"?Ae():Date.now().toString(36)+Math.random().toString(36).substring(2);function F(t,a={}){let l={...ut,...a},s=function(...c){var _,S;if(a.implicit){let g=(_="__STORYBOOK_PREVIEW__"in le?le.__STORYBOOK_PREVIEW__:void 0)==null?void 0:_.storyRenders.find(b=>b.phase==="playing"||b.phase==="rendering");if(g){let b=!((S=globalThis==null?void 0:globalThis.FEATURES)!=null&&S.disallowImplicitActionsInRenderV8),w=new nt({phase:g.phase,name:t,deprecated:b});if(b)console.warn(w);else throw w}}let u=lt.getChannel(),r=pt(),i=5,o=c.map(dt),v=c.length>1?o:o[0],d={id:r,count:0,data:{name:t,args:v},options:{...l,maxDepth:i+(l.depth||3),allowFunction:l.allowFunction||!1}};u.emit(it,d)};return s.isAction=!0,s.implicit=a.implicit,s}const{definePreview:Tt}=__STORYBOOK_MODULE_PREVIEW_API__,{global:K}=__STORYBOOK_MODULE_GLOBAL__;var ft={};ot(ft,{argsEnhancers:()=>gt,loaders:()=>yt});var Ee=(t,a)=>typeof a[t]>"u"&&!(t in a),vt=t=>{let{initialArgs:a,argTypes:l,id:s,parameters:{actions:c}}=t;if(!c||c.disable||!c.argTypesRegex||!l)return{};let u=new RegExp(c.argTypesRegex);return Object.entries(l).filter(([r])=>!!u.test(r)).reduce((r,[i,o])=>(Ee(i,a)&&(r[i]=F(i,{implicit:!0,id:s})),r),{})},mt=t=>{let{initialArgs:a,argTypes:l,parameters:{actions:s}}=t;return s!=null&&s.disable||!l?{}:Object.entries(l).filter(([c,u])=>!!u.action).reduce((c,[u,r])=>(Ee(u,a)&&(c[u]=F(typeof r.action=="string"?r.action:u)),c),{})},gt=[mt,vt],ne=!1,bt=t=>{let{parameters:{actions:a}}=t;if(!(a!=null&&a.disable)&&!ne&&"__STORYBOOK_TEST_ON_MOCK_CALL__"in K&&typeof K.__STORYBOOK_TEST_ON_MOCK_CALL__=="function"){let l=K.__STORYBOOK_TEST_ON_MOCK_CALL__;l((s,c)=>{let u=s.getMockName();u!=="spy"&&(!/^next\/.*::/.test(u)||["next/router::useRouter()","next/navigation::useRouter()","next/navigation::redirect","next/cache::","next/headers::cookies().set","next/headers::cookies().delete","next/headers::headers().set","next/headers::headers().delete"].some(r=>u.startsWith(r)))&&F(u)(c)}),ne=!0}},yt=[bt];const B=[{value:"公司",label:"公司"},{value:"學校",label:"學校"},{value:"個人工作室",label:"個人工作室（自由工作者、接案者等）"},{value:"非營利組織",label:"非營利組織"},{value:"政府機關",label:"政府機關"},{value:"其他",label:"其他"}],ht=[{value:"active",label:"啟用中"},{value:"pending",label:"審核中"},{value:"draft",label:"草稿"}],Dt={title:"表單元件/Select",id:"select",component:j,tags:["autodocs"],argTypes:{options:{description:"下拉選單的選項清單，每項含 value 與 label",control:{type:"object"}},placeholder:{description:"Placeholder 提示文字（尚未選擇時顯示）",control:{type:"text"},table:{defaultValue:{summary:"請選擇"}}},errorMessage:{description:"錯誤訊息；有值時顯示錯誤樣式",control:{type:"text"},table:{defaultValue:{summary:""}}}},args:{options:B,placeholder:"請選擇組織類型",errorMessage:""}},V={name:"預設",args:{options:B,placeholder:"請選擇組織類型",errorMessage:""}},P={name:"錯誤狀態",args:{options:B,placeholder:"請選擇組織類型",errorMessage:"請選擇組織類型"}},R={name:"互動示範（顯示已選值）",render:()=>({template:`
      <div style="padding:16px; max-width:360px;">
        <p style="font-size:13px;color:#686868;margin-bottom:12px;">
          從下拉選單選擇組織類型，選取結果將顯示於下方：
        </p>
        <DsSelect
          :options="options"
          placeholder="請選擇組織類型"
          v-model="selectedValue"
        ></DsSelect>
        <div style="margin-top:12px;font-size:13px;">
          <span style="color:#686868;">目前選取值：</span>
          <strong>{{ selectedValue ?? '（未選取）' }}</strong>
        </div>
        <hr style="margin:16px 0;border:none;border-top:1px solid #e7e7e7;">
        <p style="font-size:13px;color:#686868;margin-bottom:12px;">目前狀態：</p>
        <DsSelect
          :options="statusOptions"
          placeholder="請選擇目前狀態"
          v-model="selectedStatus"
        ></DsSelect>
        <div style="margin-top:12px;font-size:13px;">
          <span style="color:#686868;">目前選取值：</span>
          <strong>{{ selectedStatus ?? '（未選取）' }}</strong>
        </div>
      </div>
    `,setup:()=>({options:B,statusOptions:ht,selectedValue:p(null),selectedStatus:p(null)}),components:{DsSelect:j}})},I={name:"含禁用選項",args:{options:[{value:"免費版",label:"免費版"},{value:"團隊版",label:"團隊版",disabled:!0},{value:"企業版",label:"企業版",disabled:!0},{value:"個人進階版",label:"個人進階版"}],placeholder:"請選擇使用等級",errorMessage:""}},M={name:"多選項（可搜尋過濾，顯示 5.5 個）",args:{options:["台北市","新北市","桃園市","台中市","台南市","高雄市","基隆市","新竹市","嘉義市","新竹縣","苗栗縣","彰化縣","南投縣","雲林縣","嘉義縣","屏東縣","宜蘭縣","花蓮縣","台東縣","澎湖縣","金門縣","連江縣"].map(t=>({value:t,label:t})),placeholder:"請選擇縣市",errorMessage:""}};var se,oe,re;V.parameters={...V.parameters,docs:{...(se=V.parameters)==null?void 0:se.docs,source:{originalSource:`{
  name: '預設',
  args: {
    options: ORG_TYPE_OPTIONS,
    placeholder: '請選擇組織類型',
    errorMessage: ''
  }
}`,...(re=(oe=V.parameters)==null?void 0:oe.docs)==null?void 0:re.source}}};var ie,ue,ce;P.parameters={...P.parameters,docs:{...(ie=P.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  name: '錯誤狀態',
  args: {
    options: ORG_TYPE_OPTIONS,
    placeholder: '請選擇組織類型',
    errorMessage: '請選擇組織類型'
  }
}`,...(ce=(ue=P.parameters)==null?void 0:ue.docs)==null?void 0:ce.source}}};var de,pe,fe;R.parameters={...R.parameters,docs:{...(de=R.parameters)==null?void 0:de.docs,source:{originalSource:`{
  name: '互動示範（顯示已選值）',
  render: () => ({
    template: \`
      <div style="padding:16px; max-width:360px;">
        <p style="font-size:13px;color:#686868;margin-bottom:12px;">
          從下拉選單選擇組織類型，選取結果將顯示於下方：
        </p>
        <DsSelect
          :options="options"
          placeholder="請選擇組織類型"
          v-model="selectedValue"
        ></DsSelect>
        <div style="margin-top:12px;font-size:13px;">
          <span style="color:#686868;">目前選取值：</span>
          <strong>{{ selectedValue ?? '（未選取）' }}</strong>
        </div>
        <hr style="margin:16px 0;border:none;border-top:1px solid #e7e7e7;">
        <p style="font-size:13px;color:#686868;margin-bottom:12px;">目前狀態：</p>
        <DsSelect
          :options="statusOptions"
          placeholder="請選擇目前狀態"
          v-model="selectedStatus"
        ></DsSelect>
        <div style="margin-top:12px;font-size:13px;">
          <span style="color:#686868;">目前選取值：</span>
          <strong>{{ selectedStatus ?? '（未選取）' }}</strong>
        </div>
      </div>
    \`,
    setup: () => ({
      options: ORG_TYPE_OPTIONS,
      statusOptions: STATUS_OPTIONS,
      selectedValue: ref<string | null>(null),
      selectedStatus: ref<string | null>(null)
    }),
    components: {
      DsSelect
    }
  })
}`,...(fe=(pe=R.parameters)==null?void 0:pe.docs)==null?void 0:fe.source}}};var ve,me,ge;I.parameters={...I.parameters,docs:{...(ve=I.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  name: '含禁用選項',
  args: {
    // 某些條件下（例如個人帳號）只開放部分等級，其餘選項照樣列出但禁用
    options: [{
      value: '免費版',
      label: '免費版'
    }, {
      value: '團隊版',
      label: '團隊版',
      disabled: true
    }, {
      value: '企業版',
      label: '企業版',
      disabled: true
    }, {
      value: '個人進階版',
      label: '個人進階版'
    }],
    placeholder: '請選擇使用等級',
    errorMessage: ''
  }
}`,...(ge=(me=I.parameters)==null?void 0:me.docs)==null?void 0:ge.source}}};var be,ye,he;M.parameters={...M.parameters,docs:{...(be=M.parameters)==null?void 0:be.docs,source:{originalSource:`{
  name: '多選項（可搜尋過濾，顯示 5.5 個）',
  args: {
    options: ['台北市', '新北市', '桃園市', '台中市', '台南市', '高雄市', '基隆市', '新竹市', '嘉義市', '新竹縣', '苗栗縣', '彰化縣', '南投縣', '雲林縣', '嘉義縣', '屏東縣', '宜蘭縣', '花蓮縣', '台東縣', '澎湖縣', '金門縣', '連江縣'].map(name => ({
      value: name,
      label: name
    })),
    placeholder: '請選擇縣市',
    errorMessage: ''
  }
}`,...(he=(ye=M.parameters)==null?void 0:ye.docs)==null?void 0:he.source}}};const kt=["Default","WithError","Interactive","DisabledOption","ManyOptions"];export{V as Default,I as DisabledOption,R as Interactive,M as ManyOptions,P as WithError,kt as __namedExportsOrder,Dt as default};
