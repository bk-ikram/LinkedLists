class LinkedList{
    //not sure how to start
    constructor(){
        this.head = null
    }
    //Appending value
    append(value){
        //check if first node is null
        if(this.head === null)
            this.head = new Node(value,null);
        //Traverse list till end is reached
        else{
            let tmp = this.head;
            while(tmp.next !== null)
                tmp = tmp.next;
            tmp.next = new Node(value,null);
        } 
    }

    prepend(value){
        //check if first node is null
        if(this.head === null)
            this.head = new Node(value,null);
        else{
            const next = this.head;
            this.head = new Node(value,next);
        }
    }

    size(){
        let i = 0;
        let tmp = this.head;
        while(tmp.next !== null){
            i += 1;
            tmp = tmp.next;
        }
        return i;
    }

    getHead(){
        return this.head.value;
    }

    tail(){
        if(this.head === null)
            return null;
        let tmp = this.head;
        while(tmp.next !== null){
            tmp = tmp.next
        }
        return tmp.value;
    }

    at(index){
        let i = 0;
        let tmp = this.head;
        while(tmp.next !== null){
            if(i === index)
                return tmp.value;
            i += 1;
            tmp = tmp.next;
        }
        return "Error: The index supplied is out of bounds";
    }

    pop(){
        let tmp = this.head;
        let prev;
        if(tmp === null)
            return "Error: No nodes in the list detected";
        while(tmp.next !== null){
            prev = tmp;
            tmp = tmp.next;
        }
        prev.next = null;
    }

    contains(value){
        let tmp = this.head;
        while(tmp !== null){
            if(tmp.value === value)
                return true;
            tmp = tmp.next;
        }
        return false;
    }


    find(value){
        let i = 0;
        let tmp = this.head;

        while(tmp !== null){
            if(tmp.value === value)
                return i;
            i += 1;
            tmp = tmp.next;
        }
        return null;
    }

    //print a string representation of the linked list
    toString(){
        let stringifiedList = "";
        let tmp = this.head;
        while(tmp !== null){
            stringifiedList += `( ${tmp.value} ) -> `;
            tmp = tmp.next;
        }
        stringifiedList += `null`;
        return stringifiedList;
    }
}

class Node{
    constructor(value = null,next = null){
        this.value = value
        this.next = next
    }
}

export {LinkedList , Node}