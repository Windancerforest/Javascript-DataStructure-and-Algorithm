export default class LinkedList{
    constructor(){
        this.count = 0;
        this.head = undefined;
        this.equalsFn=(a,b)=>{
            return a===b
        }
    }
    push(element){
        const node =new Node(element);
        let current;
        if(this.head ==null){
            this.head = node;
        }else{
            current = this.head;
            while(current.next!= null){
                current = current.next;
            }
            current.next = node;
        }
        this.count ++;
    }
}

export class Node{
    constructor(element){
        this.element = element;
        this.next = undefined;
    }
}


const list = new LinkedList()
list.push(15)
list.push(10)

console.log(list);
console.log(
    list.toString()
);