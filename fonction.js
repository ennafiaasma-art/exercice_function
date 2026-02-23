// ________________________fonction remplirTbleau()____________
// function remplirTbleau(length){
//     let taab=[];
//     for(let i=0;i<taab.length;i++){
//         let nombre;
//         let num=Number(nombre);
//         do{

//             num=prompt(`entere des nombre ${i+1}`)
//         }while(isNaN(num));
//         taab.push(nombre);
//     }
//     return taab;
// }




// ________________________fonction sommeTbleau(tab)____________
// function sommeTbleau(tab){
//     let tab=[];
//     let result=0
//     for(let i=0;i<tab.length;i++){
//         result+=tab[i]
//     }
// return result
// }
// ______________________________________function sommeTbleau(tab)______________

// function maxTbleau(tab){ 
//     let max=tab[0];
//     for (let i =1;i<tab.length;i++){

//         if(tab[i]>max){
//             tab[i]=max
//         }
//     }
//     return max
// }


// ___________________________ function compterOccurences(tab , valeur) _________________
// function compterOccurences(tab , valeur){
//     let tab=[];
//     let valeur=0;
//      for (let i =0;i<tab.length;i++){
//         if (tab[i]===valeur){
//             valeur++
//         }
//      }
//  return valeur;
// }



// _____________________________fonction inverserTableau(tab)_____________________


function inverserTableau(tab){


    let tab=[];
    for(let i=tab.length-1 ;i>=0;i--){
        nouveauTab.push(tab[i])
    }

return  nouveauTab
}