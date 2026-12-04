export function normalizeCveItem(cveItem){
    const authorised_stack = ["Vue", "Node.js", "Docker", "SQL", "Autre"];
    var cveItemCopy = cveItem;

    for(const x of cveItemCopy){
        if(!x.cvss || (x.cvss < 0 || x.cvss > 10) || isNaN(x.cvss)){
            x.cvss = 0.0;
        }

        if(!authorised_stack.includes(x.stack) || !x.stack){
            x.stack = 'Autre';
        }

        if(!x.description){
            x.description = x.title;
        }

        if(!x.id || x.title){
            //remove x from the copied array
        }
    }

    return cveItemCopy;
}