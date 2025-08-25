import { SUBJECTS } from './constants.js';

export function getQueryParam(key){
    const params = new URLSearchParams(window.location.search);
    return params.get(key);
}

export function renderSubjectOptions(selectElement){
    if(!selectElement) return;
    selectElement.innerHTML = SUBJECTS.map(s => `<option value="${s}">${s}</option>`).join('');
}

export function toTagArray(csv){
    if(!csv) return [];
    return csv.split(',').map(t => t.trim()).filter(Boolean).slice(0,10);
}

export function formatDateFromTimestamp(ts){
    try{
        const d = ts?.toDate ? ts.toDate() : new Date();
        return d.toLocaleDateString();
    }catch(e){
        return '';
    }
}


