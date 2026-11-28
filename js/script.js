// IMPORTANT, COMPLETE REFACTOR

/* Dungeon loot splitter Phase 1 */

const lootItems = []
const messageCodes = [
    'Loot added successfully',
    'Please enter loot item name',
    'Please enter a valid positive number.',
    'This item already exists',
] //indexed array for updates to elementId 'Message', 
//considering making these objects with {name:'msg', message:'str', color:'###'}

const submitButton = document.getElementById('submitButton')
submitButton.addEventListener('click', updateDom)

const splitLoot = document.getElementById('splitLoot')
splitLoot.addEventListener('click', myFunc)

//new func
function addLoot(){}
function renderLoot() {
    // check for valid positive int

}
function splitLoot() {
    // Calculate the total from the array rather than maintaining two separate totals.
    // Handle an empty loot list, missing or invalid party size, negative loot values, and empty inputs. Display any error or status message in the page, not in an alert
}

function validateSplit (partySize) {
    document.getElementById('partySize')
    document.getElementById('partySizeMessge')
    if partySize <= 0 {
        
    }
}

function updateDom() {
    const name = document.getElementById('lootName').value
    const value = parseFloat(document.getElementById('lootValue').value)
    const message = document.getElementById('Message')
    const ulItems = document.getElementById('itemsList')
    const totalValue = document.getElementById('totalValue')
    // console.log('total value', totalValue, typeof totalValue)



    // console.log(`Entered new item & value: ${name}:${value}\n`,
    //     'message before altering:',message.outerHTML)

    const validity = validEntry(name, value) //returns str
    
    if (validity === 'valid') { 
        // console.log('Valid item, proceeding to check repeat >>') 
        const newItem = {name,value}
        let repeat = repeatName(newItem, lootItems)

        if (!repeat){ // Adds new object to list only if not repeated or invalid
            // console.log('Item not repeated, adding to list')
            lootItems.push(newItem)

            ulItems.innerHTML = '' //resets inner elements before looping list
            for (let i=0; i<lootItems.length; i++) {
                ulItems.innerHTML = ulItems.innerHTML + (`<li>${lootItems[i].name} - ${lootItems[i].value.toFixed(2)}</li>`)
            } 

            let totals = 0
            for (let i=0; i<lootItems.length; i++) {
                totals += lootItems[i].value
                totalValue.innerHTML = totals.toFixed(2)
                // Displays to fixed values, but maintains original value
            }
            message.style.color = 'green'
            message.innerHTML = messageCodes[0]
            // console.log('new message', message.innerHTML)

        }
        else {
            // console.error('item is repeated, and rejected', repeat)
            message.style.color = 'red'
            message.innerHTML = messageCodes[3]
        }
    }
    // error messages depending on error
    else if (validity === messageCodes[1]) {
        // console.error('missing item name')
        message.style.color = 'red'
        message.innerHTML = validity
    }
    else if (validity === messageCodes[2]) {
        // console.error('missing item value')
        message.style.color = 'red'
        message.innerHTML = validity
    }
    else {
        // console.error('Fatal fundamental Error')
        message.innerHTML = 'ERROR'
    }

    // console.log(`new list length ${lootItems.length}\n actual array:`, lootItems,'\n')
}

function validEntry(name, value) { // simple str and int validation
    let validity = 'valid'
    if (name === '') {
        validity = messageCodes[1]
        return validity
    }
    else if (isNaN(value) || value <= 0){
        validity = messageCodes[2]
        return validity
    }
    else {
        return validity
    }
}

function repeatName(newObj, lootItems) { //checks for repeat and exits early if so
    let repeat = false
    for (let i=0; i<lootItems.length; i++) {
        if (newObj.name.toLowerCase() === lootItems[i].name.toLowerCase()) {
            repeat = true
            break        
        }
        else {
            'mandatory else block. Nothing to do here..'
        }
    }
    return repeat
}



// // End of JS
