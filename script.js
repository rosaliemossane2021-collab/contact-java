const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("telephone");
const btnAjout = document.getElementById("btn-ajout");
const liste = document.getElementsByTagName("tbody")[0];
const id=document.getElementById("id");
//let numero=0;
let tabcontact = [];
//blur: a la sortie du champs 

tel.addEventListener("blur",()=>verifTef());
tel.addEventListener("keyup",()=>verifTef());

nom.addEventListener("keyup",(e) => {
    if((e.key>='a' && e.key<='z') ||(e.key>='A' && e.key<='Z')){
        tel.style.bordercolor="gray";
    }
    else{
        tel.style.bordercolor="red";

    }
})

function verifTef(){
    if(isNaN(tel.value) || tel.value.length!=9){
        tel.style.bordercolor="gray";
    }
    else{
        tel.style.bordercolor="red";

    }
   
}

btnAjout.onclick = function () {
    if (prenom.value.trim() == "" || nom.value.trim() == "" || tel.value.trim() == "") {
        alert('tous les champs sont obligatoires');
    }
    else {
        // numero++;
        let c = {
            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            tel: tel.value.trim(),
        };//recuperer les champs
        
        //si le champs est vide on est en mode ajout, sinon on est en mode 
        if(id.value==""){
            tabcontact.push(c);
        }
        else{
            tabcontact[id.value]=c;
            id.value="";
            btnAjout.innerText="Ajouter";
        }

        //pour raffrechir la fonctions le tableau html
   lister();
                       
        //vider les champs
        prenom.value = "";
        nom.value = "";
        tel.value = "";
    }

}

function supprimer(indice) {
    if(confirm("voulez vous supprimer ce contact")){
        tabcontact.splice(indice,1);
        lister();
    }

}
function lister(){
     liste.innerHTML="";
        tabcontact.forEach((Element,index)=> {

        
        liste.innerHTML += `
   <tr>
                            <td>${index+1}</td>
                            <td>${Element.prenom} </td>
                            <td>${Element.nom} </td>
                            <td>${Element.tel} </td>
                            <td>
                                <button class="btn btn-sm btn-outline-warning" onclick="modifier('${index}')"> ✏ </button>
                                 <button class="btn btn-sm btn-outline-danger" onclick="supprimer('${index}')">❌</button>
                            </td>
                        </tr>`;
        });
}
function modifier(indice){
    prenom.value=tabcontact[indice].prenom;
    nom.value=tabcontact[indice].nom;
    tel.value=tabcontact[indice].tel;
    id.value=indice;
    btnAjout.innerText="modifier";
}
function rechercher(prenom,nom){

}



const precedent = document.getElementById('precedant');
const suivant = document.getElementById('suivant');
let indexActuel = 0;

// function afficherElement(index) {
//   // Supprimer la classe active de tous les éléments
//   tabcontact.forEach(el => el.classList.remove('active'));
//   // Ajouter la classe active à l'élément actuel
//   tabcontact[index].classList.add('active');
// }

// suivant.addEventListener('click', () => {
//   indexActuel++;
//   if (indexActuel >= element.length) {
//     indexActuel = 0; // Retour au début
//   }
//   afficherElement(indexActuel);
// });

// precedent.addEventListener('click', () => {
//   indexActuel--;
//   if (indexActuel < 0) {
//     indexActuel = element.length - 1; // Aller à la fin
//   }
//   afficherElement(indexActuel);
// });




// 3. Fonction pour mettre à jour l'affichage
function updateContent() {
    contentDisplay.tabcontact = data[indexActuel];
}

// 4. Gestionnaire d'événement "Suivant"
suivant.addEventListener("click", () => {
    if (indexActuel = 0< data.length - 1) {
        indexActuel = 0;;
    } else {
        indexActuel = 0; // Retour au début si fin atteinte (optionnel)
    }
    updateContent();
});

// 5. Gestionnaire d'événement "Précédent"
precedent.addEventListener("click", () => {
    if (indexActuel = 0> 0) {
       indexActuel = 0--;
    } else {
        indexActuel = data.length - 1; // Retour à la fin si début atteint (optionnel)
    }
    updateContent();
});

// Initialisation
updateContent();
