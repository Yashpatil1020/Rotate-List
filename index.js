var rotateRight = function(head, k) {
    if(head=== null || head.next === null || k===0){
        return head;
    }
    let curr=head;
    let len=1;
    while(curr.next !== null){
        curr = curr.next;
        len++;
    }
    k=k%len;
    if(k===0){
        return head;
    }
    curr.next=head;
    let newCurr=head;
    let steps=len-k;
    for(let i=1; i<steps; i++){
        newCurr= newCurr.next;
    }
    let newHead= newCurr.next;
    newCurr.next=null;
    return newHead;
};