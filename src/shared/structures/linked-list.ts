class DLLNode<T> {
  value: T;
  next: DLLNode<T> | null = null;
  prev: DLLNode<T> | null = null;

  constructor(value: T, prev: DLLNode<T> | null = null, next: DLLNode<T> | null = null) {
    this.value = value;
    this.prev = prev;
    this.next = next;
  }
}

export class DoublyLinkedList<T> {
  private head: DLLNode<T> | null = null;
  private tail: DLLNode<T> | null = null;
  private count = 0;

  get size(): number {
    return this.count;
  }

  append(value: T): void {
    const node = new DLLNode(value, this.tail, null);
    if (!this.tail) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.count++;
  }

  prepend(value: T): void {
    const node = new DLLNode(value, null, this.head);
    if (!this.head) {
      this.head = node;
      this.tail = node;
    } else {
      this.head.prev = node;
      this.head = node;
    }
    this.count++;
  }

  toArray(): T[] {
    const result: T[] = [];
    let curr = this.head;
    while (curr) {
      result.push(curr.value);
      curr = curr.next;
    }
    return result;
  }

  removeAt(index: number): T | undefined {
    if (!Number.isInteger(index) || index < 0 || index >= this.count) {
      return undefined;
    }

    let curr = this.head;
    for (let i = 0; i < index && curr; i++) {
      curr = curr.next;
    }
    if (!curr) {
      return undefined;
    }

    if (curr.prev) {
      curr.prev.next = curr.next;
    } else {
      this.head = curr.next;
    }

    if (curr.next) {
      curr.next.prev = curr.prev;
    } else {
      this.tail = curr.prev;
    }

    const value = curr.value;
    curr.prev = null;
    curr.next = null;
    this.count--;
    return value;
  }
}
