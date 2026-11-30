
(function(){
    function sessao(){
        try {var token=sessionStorage.getItem('arquivo_token');return token?{token:token}:sessionStorage.getItem('arquivo_demo')==='sim'?{demo:true}:null;} catch(e){return null;}
    }
    function valido(tema){return temasArquivo.some(t=>t.id===tema);}
    function aplicar(tema){document.documentElement.dataset.tema=valido(tema)?tema:'vigilia';}
    function chave(s){return s.demo?'arquivo_demo_tema':'arquivo_tema_sessao';}
    function guardar(s,tema){
        try{if(s.demo)localStorage.setItem(chave(s),tema);else sessionStorage.setItem(chave(s),JSON.stringify({token:s.token,tema:tema}));}catch(e){}
    }
    function local(s){
        try{if(s.demo)return localStorage.getItem(chave(s));var r=JSON.parse(sessionStorage.getItem(chave(s))||'null');return r&&r.token===s.token?r.tema:null;}catch(e){return null;}
    }
    function atualizar(){
        var s=sessao();
        aplicar(s?local(s):'vigilia');
        if(!s||s.demo)return Promise.resolve();
        return fetch('/api/preferencias/tema',{headers:{Authorization:'Bearer '+s.token},cache:'no-store'})
            .then(r=>r.ok?r.json():null).then(r=>{var atual=sessao();if(r&&atual&&atual.token===s.token&&valido(r.tema)){guardar(s,r.tema);aplicar(r.tema);}}).catch(()=>{});
    }
    window.temaPronto=atualizar();
    window.addEventListener('pageshow',e=>{if(e.persisted)window.temaPronto=atualizar();});
    window.salvarTemaArquivo=async function(tema){
        if(!valido(tema))throw new Error('Tema inválido.');
        var s=sessao();if(!s)throw new Error('Entre na sua conta.');
        await window.temaPronto;
        if(!s.demo){
            var r=await fetch('/api/preferencias/tema',{method:'PUT',headers:{Authorization:'Bearer '+s.token,'Content-Type':'application/json'},body:JSON.stringify({tema:tema})});
            if(!r.ok)throw new Error('Não foi possível salvar o tema.');
        }
        guardar(s,tema);aplicar(tema);
    };
})();
