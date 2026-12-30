import{d as Z,w as E,o as _,B as ee,g as v,q as t,b as ae,n as O,t as L,f as y,C as ne,D as te,T as oe,k as D,E as S,p as m}from"./vue.esm-bundler-DJWZmhoI.js";import{_ as W}from"./DsButton-BT0aZAiX.js";import{m as b,i as re}from"./error-tooltip-DqEFUPYO.js";import"./DsIcon-C8y-pfEi.js";import"./pdf-render.util-P7DRlDqo.js";import"./_commonjsHelpers-Bx2EM-6T.js";import"./DsLabel-DJ2cxIbm.js";const le=["a[href]","area[href]","button","input","select","textarea","iframe","[tabindex]",'[contenteditable=""]','[contenteditable="true"]'].join(",");function se(e){return e.disabled||e.tabIndex<0||e instanceof HTMLInputElement&&e.type==="hidden"?!1:e.getClientRects().length>0&&getComputedStyle(e).visibility!=="hidden"}function B(e){return Array.from(e.querySelectorAll(le)).filter(se)}function ie(e){let d=null,r=[];const u=l=>{const n=document.createElement("div");return n.tabIndex=0,n.setAttribute("aria-hidden","true"),n.className="ds-focus-trap-anchor",n.addEventListener("focus",()=>{const i=B(e);((l?i[i.length-1]:i[0])??e).focus()}),n};return{activate(){d=document.activeElement instanceof HTMLElement?document.activeElement:null;const l=u(!0),n=u(!1);e.before(l),e.after(n),r=[l,n],(B(e)[0]??e).focus()},deactivate(){r.forEach(l=>l.remove()),r=[],d&&document.contains(d)&&d.focus(),d=null}}}const ce=["aria-labelledby","aria-describedby"],de={class:"dialog-wrapper"},ue={class:"dialog-header-section"},fe={class:"dialog-header-row"},me=["id"],pe=["id"];let ge=0;const V=Z({inheritAttrs:!1,__name:"DsDialog",props:{isOpen:{type:Boolean,default:!1},header:{default:"Header"},content:{default:"Content"},propClass:{default:"Warning"},confirmText:{default:"確認封存"},confirmIcon:{default:"Trash-Del"},showCancel:{type:Boolean,default:!0},cancelText:{default:"取消並關閉"},loading:{type:Boolean,default:!1}},emits:["cancel","confirm"],setup(e,{emit:d}){const r=e,u=d,l=D(!1),n=D(!1),i=D(null);let f,s=null;const c=`dialog-${++ge}`;function N(a){a.key==="Escape"&&(re(a)||r.isOpen&&b.isTopmost(c)&&(a.preventDefault(),!a.repeat&&q()))}const Q="處理中，完成後才能關閉";function q(){r.loading||n.value||p||u("cancel")}function I(){n.value||p||u("confirm")}let T=!1,p=!1;function X(a){if(!(a.key!=="Enter"&&a.key!==" ")){if(a.repeat){a.preventDefault();return}a.key===" "&&(T=r.loading)}}function Y(a){a.key!==" "||!T||(T=!1,!r.loading&&(p=!0,setTimeout(()=>p=!1)))}let w=null;return E(()=>r.loading,async a=>{var A;const o=i.value;if(!o)return;const g=document.activeElement;if(await S(),!(!r.isOpen||i.value!==o))if(a){if(!g||!o.contains(g)||!g.matches(":disabled"))return;w=g,o.focus()}else document.activeElement===o&&((A=w??B(o)[0])==null||A.focus()),w=null}),E(()=>r.isOpen,a=>{a?(f&&clearTimeout(f),l.value=!0,n.value=!1,b.register(c)):l.value&&(b.unregister(c),n.value=!0,f=setTimeout(()=>{l.value=!1,n.value=!1},250))},{immediate:!0}),E(i,a=>{a?(s=ie(a),S(()=>s==null?void 0:s.activate())):(s==null||s.deactivate(),s=null)}),_(()=>document.addEventListener("keydown",N)),ee(()=>{document.removeEventListener("keydown",N),f&&clearTimeout(f),b.unregister(c),s==null||s.deactivate()}),(a,o)=>(m(),v(oe,{to:"body"},[t("span",te({class:"ds-dialog"},a.$attrs),[l.value?(m(),ae("div",{key:0,class:O(["dialog-overlay",{"dialog-overlay--leaving":n.value}]),onClick:o[0]||(o[0]=ne(()=>{},["stop"]))},[t("div",{class:O(["dialog-backdrop",{"dialog-backdrop--leaving":n.value}])},null,2),t("div",{ref_key:"cardEl",ref:i,class:O(["dialog-card",{"dialog-card--leaving":n.value}]),role:"dialog","aria-modal":"true","aria-labelledby":`${c}-title`,"aria-describedby":`${c}-content`,tabindex:"-1",style:{outline:"none"}},[t("div",de,[t("div",ue,[t("div",fe,[o[1]||(o[1]=t("span",{class:"dialog-header-icon"},[t("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none"},[t("circle",{cx:"12",cy:"12",r:"10",stroke:"currentColor","stroke-width":"1.5"}),t("path",{d:"M12 8.5v1.5",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round"}),t("path",{d:"M12 12.5v4",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round"})])],-1)),t("span",{id:`${c}-title`,class:"dialog-header-title"},L(e.header),9,me)]),o[2]||(o[2]=t("div",{class:"dialog-divider"},null,-1))]),t("div",{id:`${c}-content`,class:"dialog-content"},L(e.content),9,pe),t("div",{class:"dialog-actions",onKeydown:X,onKeyup:Y},[e.showCancel?(m(),v(W,{key:0,variant:"elevated",text:e.cancelText,"full-width":!0,disabled:e.loading,"clickable-when-disabled":!0,"disabled-message":Q,style:{flex:"1"},onBtnClick:q},null,8,["text","disabled"])):y("",!0),e.propClass==="Warning"?(m(),v(W,{key:1,text:e.confirmText,variant:"filled",color:"danger","left-icon":e.confirmIcon,"full-width":!0,loading:e.loading,style:{flex:"1"},onBtnClick:I},null,8,["text","left-icon","loading"])):y("",!0),e.propClass==="Normal"?(m(),v(W,{key:2,text:e.confirmText,variant:"filled",color:"primary","full-width":!0,loading:e.loading,style:{flex:"1"},onBtnClick:I},null,8,["text","loading"])):y("",!0)],32)])],10,ce)],2)):y("",!0)],16)]))}});V.__docgenInfo={exportName:"default",displayName:"DsDialog",description:"",tags:{},props:[{name:"isOpen",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"header",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Header'"}},{name:"content",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Content'"}},{name:"propClass",required:!1,type:{name:"union",elements:[{name:'"Warning"'},{name:'"Normal"'}]},defaultValue:{func:!1,value:"'Warning'"}},{name:"confirmText",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'確認封存'"}},{name:"confirmIcon",description:"Warning 確認鈕的左側圖示；非刪除的確認傳 '' 拿掉圖示（仍保留紅色）",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Trash-Del'"}},{name:"showCancel",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"true"}},{name:"cancelText",description:"取消（次要）按鈕文字",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'取消並關閉'"}},{name:"loading",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}}],events:[{name:"cancel"},{name:"confirm"}],sourceFiles:["/home/runner/work/mendesky-ds-vue/mendesky-ds-vue/src/components/dialog/DsDialog.vue"]};const De={title:"浮層元件/Dialog",id:"dialog",component:V,decorators:[()=>({template:'<div class="dialog-story"><story /></div>'})],tags:["autodocs"],argTypes:{isOpen:{control:"boolean",description:"控制 dialog 顯示 / 隱藏",table:{defaultValue:{summary:"false"}}},header:{control:"text",description:"Dialog 標題文字",table:{defaultValue:{summary:"Header"}}},content:{control:"text",description:"Dialog 內文說明",table:{defaultValue:{summary:"Content"}}},propClass:{control:"select",options:["Warning","Normal"],description:"樣式語意：Warning 紅色確認鍵 / Normal 藍色確認鍵",table:{defaultValue:{summary:"Warning"}}},confirmText:{control:"text",description:"確認按鈕文字",table:{defaultValue:{summary:"確認封存"}}},onCancel:{action:"cancel"},onConfirm:{action:"confirm"}}},h={args:{isOpen:!1,header:"刪除聯絡窗口資料",content:"此動作無法復原，請確認是否刪除該位聯絡窗口資料",propClass:"Warning",confirmText:"確認刪除"}},x={args:{isOpen:!0,header:"刪除聯絡窗口資料",content:"此動作無法復原，請確認是否刪除該位聯絡窗口資料",propClass:"Warning",confirmText:"確認刪除"}},k={args:{isOpen:!0,header:"放棄設定？",content:"目前填寫的內容尚未儲存，放棄後將不會保留。",propClass:"Normal",confirmText:"放棄"}},C={render:()=>({template:`
      <div style="padding:24px;">
        <button
          @click="open = !open"
          style="padding:8px 16px;background:#1976d2;color:#fff;border:none;border-radius:6px;cursor:pointer;">
          {{ open ? '關閉 Dialog' : '開啟 Dialog' }}
        </button>
        <DsDialog
          :isOpen="open"
          header="永久刪除無法回復"
          content="此操作將永久刪除此則備註，無法撤回，是否繼續？"
          propClass="Warning"
          confirmText="確認刪除"
          @cancel="open = false"
          @confirm="open = false">
        </DsDialog>
      </div>
    `,setup:()=>({open:D(!1)}),components:{DsDialog:V}})};var K,$,M;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    isOpen: false,
    header: '刪除聯絡窗口資料',
    content: '此動作無法復原，請確認是否刪除該位聯絡窗口資料',
    propClass: 'Warning',
    confirmText: '確認刪除'
  }
}`,...(M=($=h.parameters)==null?void 0:$.docs)==null?void 0:M.source}}};var H,F,R;x.parameters={...x.parameters,docs:{...(H=x.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    header: '刪除聯絡窗口資料',
    content: '此動作無法復原，請確認是否刪除該位聯絡窗口資料',
    propClass: 'Warning',
    confirmText: '確認刪除'
  }
}`,...(R=(F=x.parameters)==null?void 0:F.docs)==null?void 0:R.source}}};var j,z,P;k.parameters={...k.parameters,docs:{...(j=k.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    header: '放棄設定？',
    content: '目前填寫的內容尚未儲存，放棄後將不會保留。',
    propClass: 'Normal',
    confirmText: '放棄'
  }
}`,...(P=(z=k.parameters)==null?void 0:z.docs)==null?void 0:P.source}}};var U,G,J;C.parameters={...C.parameters,docs:{...(U=C.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <div style="padding:24px;">
        <button
          @click="open = !open"
          style="padding:8px 16px;background:#1976d2;color:#fff;border:none;border-radius:6px;cursor:pointer;">
          {{ open ? '關閉 Dialog' : '開啟 Dialog' }}
        </button>
        <DsDialog
          :isOpen="open"
          header="永久刪除無法回復"
          content="此操作將永久刪除此則備註，無法撤回，是否繼續？"
          propClass="Warning"
          confirmText="確認刪除"
          @cancel="open = false"
          @confirm="open = false">
        </DsDialog>
      </div>
    \`,
    setup: () => ({
      open: ref(false)
    }),
    components: {
      DsDialog
    }
  })
}`,...(J=(G=C.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};const Te=["WarningClosed","WarningOpen","NormalOpen","Interactive"];export{C as Interactive,k as NormalOpen,h as WarningClosed,x as WarningOpen,Te as __namedExportsOrder,De as default};
