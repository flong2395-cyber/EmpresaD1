import { DEMO_EMPLOYEES } from '../modules/workspace/incidents-capabilities.js';
const el=(tag,text='')=>{const n=document.createElement(tag);n.textContent=text;return n;};
export function createIncidentResources(item, handlers, permissions) {
    const root=el('section');root.className='ed-incidents-resources';const urls=[];
    root.append(el('h3','Responsables demo'));
    if(permissions.assign && Array.isArray(item.assignees)) {
        const form=el('form'),searchLabel=el('label','Buscar empleado demo'),search=el('input');search.type='search';searchLabel.append(search);form.append(searchLabel);
        const group=el('fieldset');group.append(el('legend','Seleccionar responsables del departamento'));
        const primaryLabel=el('label','Responsable principal'),primary=el('select');primaryLabel.append(primary);
        const people=DEMO_EMPLOYEES.filter(person=>person.department===item.department);
        const checks=people.map(person=>{const label=el('label'),check=el('input');check.type='checkbox';check.value=person.name;check.checked=item.assignees.includes(person.name);label.append(check,document.createTextNode(' '+person.name+' — '+person.department));group.append(label);return {person,label,check};});
        function refresh(){const selected=checks.filter(c=>c.check.checked);const old=primary.value || item.primaryAssignee;primary.replaceChildren(new Option('Selecciona responsable principal',''));selected.forEach(({person})=>primary.append(new Option(person.name,person.name)));if(selected.some(c=>c.person.name===old))primary.value=old;}
        search.addEventListener('input',()=>{const q=search.value.toLocaleLowerCase('es');checks.forEach(c=>c.label.hidden=!c.person.name.toLocaleLowerCase('es').includes(q));});group.addEventListener('change',refresh);refresh();
        const submit=el('button','Guardar responsables demo');submit.type='submit';submit.className='ed-incidents-button';const error=el('p');error.setAttribute('role','alert');error.tabIndex=-1;form.append(group,primaryLabel,submit,error);
        form.addEventListener('submit',async e=>{e.preventDefault();submit.disabled=true;try{await handlers.assignees({assignees:checks.filter(c=>c.check.checked).map(c=>c.person.name),primary:primary.value});}catch(ex){error.textContent=ex.message;error.focus();}finally{submit.disabled=false;}});root.append(form);
    } else root.append(el('p',Array.isArray(item.assignees)?`Principal: ${item.primaryAssignee || 'No indicado'}`:'Responsables no disponibles.'));
    root.append(el('h3','Adjuntos temporales'),el('p','Validación preliminar de demostración; no sustituye controles de seguridad ni análisis del servidor. Máximo 5 archivos, 25 MB por archivo y 50 MB en total.'));
    if(!Array.isArray(item.attachments))root.append(el('p','Adjuntos no disponibles.'));
    else {
        const list=el('ul');for(const file of item.attachments){const li=el('li');li.append(el('span',`${file.name} · ${file.type} · ${file.size} bytes`));const source=handlers.getFile(file.id);
            if(source && ['image/jpeg','image/png','image/webp'].includes(file.type)){const url=URL.createObjectURL(source);urls.push(url);const img=el('img');img.src=url;img.alt=`Vista previa de ${file.name}`;img.className='ed-incidents-preview';li.append(img);}
            if(permissions.attach){const remove=el('button','Retirar adjunto');remove.type='button';remove.className='ed-incidents-button';remove.setAttribute('aria-label',`Retirar adjunto ${file.name}`);remove.addEventListener('click',async()=>{remove.disabled=true;try{await handlers.remove(file.id);}catch(ex){error.textContent=ex.message;error.focus();remove.disabled=false;}});li.append(remove);}list.append(li);}root.append(list);
        const error=el('p');error.setAttribute('role','alert');error.tabIndex=-1;root.append(error);
        if(permissions.attach){const form=el('form'),label=el('label','Seleccionar archivos demo'),input=el('input');input.type='file';input.multiple=true;input.accept='.jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf';label.append(input);const submit=el('button','Añadir archivos demo');submit.type='submit';submit.className='ed-incidents-button';form.append(label,submit);form.addEventListener('submit',async e=>{e.preventDefault();submit.disabled=true;try{await handlers.add(Array.from(input.files));}catch(ex){error.textContent=ex.message;error.focus();}finally{submit.disabled=false;}});root.append(form);}
    }
    return {element:root,destroy(){urls.forEach(url=>URL.revokeObjectURL(url));}};
}
