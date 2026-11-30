// IMPORTANT, COMPLETE REFACTOR

/* Dungeon loot splitter Phase 1 */

const lootItems = []
const messageCodes = [
    'Loot added successfully',
    'Please enter loot item name',
    'Please enter a valid positive number loot value.',
    'This loot item already exists',
    'Please enter a valid positive whole number for party size.',
    'Must have atleast 1 Loot item to split between party members'
] //indexed array for updates to elementId 'Message', 
//considering making these objects with {name:'msg', message:'str', color:'###'}

const submitButton = document.getElementById('submitButton')
submitButton.addEventListener('click', addLoot)

const splitLootButton = document.getElementById('splitLootButton')
splitLootButton.addEventListener('click', splitLoot)

//new func
function addLoot(){
    // gets data, validates, adds to array
    const name = document.getElementById('lootName').value
    const value = parseFloat(document.getElementById('lootValue').value)
    const message = document.getElementById('Message')
    
    const validity = validEntry(name, value) //returns str

    if (validity === 'valid') { 
        // console.log('Valid item, proceeding to check repeat >>') 
        const newItem = {name,value}
        let repeat = repeatName(newItem, lootItems)

        if (!repeat){ // Adds new object to list only if not repeated or invalid
            lootItems.push(newItem)
            // renderLoot()
        }
        else {
            // console.error('item is repeated, and rejected', repeat)
            message.style.color = 'red'
            message.innerHTML = messageCodes[3]
            return
        }
    }
    // error messages depending on error
    else if (validity === messageCodes[1]) {
        // console.error('missing item name')
        message.style.color = 'red'
        message.innerHTML = validity
        return
    }
    else if (validity === messageCodes[2]) {
        // console.error('missing item value')
        message.style.color = 'red'
        message.innerHTML = validity
        return
    }
    else {
        // console.error('Fatal fundamental Error')
        message.innerHTML = 'ERROR'
        return
    }
    renderLoot()
}

function renderLoot() {
    //displays array values and message to screen
    const message = document.getElementById('Message')
    const ulItems = document.getElementById('itemsList')
    const totalValue = document.getElementById('totalValue')
    const partyTotalValue = document.getElementById('partyTotalValue')

    
    ulItems.innerHTML = '' //resets inner elements before looping list
    for (let i=0; i<lootItems.length; i++) {
        ulItems.innerHTML = ulItems.innerHTML + (`<li>${lootItems[i].name} - $${lootItems[i].value.toFixed(2)}</li>`)
    } 
    totalValue.innerHTML = '$'+lootTotal().toFixed(2) 
    partyTotalValue.innerHTML = '$'+lootTotal().toFixed(2) 

    message.style.color = 'green'//rgb(0,255,0
    message.innerHTML = messageCodes[0]
}

function splitLoot() { //checks for valid inputs, then splits loot value by party members
    const partyMembers = document.getElementById('partyMembers')
    const perMember = document.getElementById('perMember')
    const message = document.getElementById('partyMessage')
    let newMessage = ''
    const valid = validateSplit()

    if (valid){
        if (lootItems.length >= 1) { // gets party, value totals, then calculates and displays split
            const members  = parseInt(partyMembers.value)
            const totalValue = lootTotal()
            const perMemberVal = (totalValue/members).toFixed(2)
            perMember.innerHTML = `$${perMemberVal}`
            
            message.style.color = 'green'//rgb(0,255,0)
            newMessage = 'Valid Party Size'
            message.innerHTML = newMessage
        }
        else { //error for invalid items
            newMessage = messageCodes[5]
            message.style.color = 'rgb(255, 0, 0)'
            message.innerHTML = newMessage
            console.log('Must have atleast 1 Loot item to split between party members')
        }
    }
    else { //error for invalid party num
        message.style.color = 'rgb(255, 0, 0)'
        newMessage = messageCodes[4]
        message.innerHTML = newMessage
        console.log('Must Enter Valid party members number')
    }
}

function validateSplit () {
    // Potentially add message updates in here? to return message t/f? since it should validate loot length too
    // that or delete the function lol, but this is is a rather larger if block. Maybe it'd be better off as switch, since I have 3 values?
    const partyMembers  = document.getElementById('partyMembers').value
    if (parseInt(partyMembers) <= 0 || parseFloat(partyMembers) > parseInt(partyMembers) || isNaN(parseInt(partyMembers))) { //checks if float, negative, or NaN
            console.log('empty')
            return false
        }
        else {
            return true
        }
}

function lootTotal() {  //Totals values when called
    let totalValue = 0
    for (i=0; i<lootItems.length; i++) {
        totalValue += lootItems[i].value
    }
    return totalValue
}

// function updateDom() {
//     const name = document.getElementById('lootName').value
//     const value = parseFloat(document.getElementById('lootValue').value)
//     const message = document.getElementById('Message')
//     const ulItems = document.getElementById('itemsList')
//     const totalValue = document.getElementById('totalValue')
//     console.log('total value', totalValue, typeof totalValue)



//     // console.log(`Entered new item & value: ${name}:${value}\n`,
//     //     'message before altering:',message.outerHTML)

//     const validity = validEntry(name, value) //returns str
    
//     if (validity === 'valid') { 
//         // console.log('Valid item, proceeding to check repeat >>') 
//         const newItem = {name,value}
//         let repeat = repeatName(newItem, lootItems)

//         if (!repeat){ // Adds new object to list only if not repeated or invalid
//             // console.log('Item not repeated, adding to list')
//             lootItems.push(newItem)
//             // RENDER LOOT HERE
//             ulItems.innerHTML = '' //resets inner elements before looping list
//             for (let i=0; i<lootItems.length; i++) {
//                 ulItems.innerHTML = ulItems.innerHTML + (`<li>${lootItems[i].name} - ${lootItems[i].value.toFixed(2)}</li>`)
//             } 
//             totalValue.innerHTML = lootTotal().toFixed(2)      
//             message.style.color = 'green'//rgb(0,255,0
//             message.innerHTML = messageCodes[0]
//             // console.log('new message', message.innerHTML)

//         }
//         else {
//             // console.error('item is repeated, and rejected', repeat)
//             message.style.color = 'red'
//             message.innerHTML = messageCodes[3]
//         }
//     }
//     // error messages depending on error
//     else if (validity === messageCodes[1]) {
//         // console.error('missing item name')
//         message.style.color = 'red'
//         message.innerHTML = validity
//     }
//     else if (validity === messageCodes[2]) {
//         // console.error('missing item value')
//         message.style.color = 'red'
//         message.innerHTML = validity
//     }
//     else {
//         // console.error('Fatal fundamental Error')
//         message.innerHTML = 'ERROR'
//     }

//     // console.log(`new list length ${lootItems.length}\n actual array:`, lootItems,'\n')
// }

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
