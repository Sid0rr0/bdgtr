# bdgtr

A personal finance app for recording where money sits and how it moves.

## Language

**Wallet**:
One place money sits, such as a bank account, a card or cash, with its own balance and a single currency. It has one or more **Members**.
_Avoid_: Account, bank account

**Shared Wallet**:
A **Wallet** with more than one **Member**.
_Avoid_: Joint wallet, group wallet

**Archived Wallet**:
A **Wallet** no longer in use: it takes no new **Transactions**, but its past ones still count.
_Avoid_: Closed wallet, hidden wallet, deleted wallet

**Account**:
A person's login to bdgtr.
_Avoid_: User, profile

**Member**:
An **Account** that has access to a **Wallet**.
_Avoid_: Owner, participant

**Transaction**:
A single amount of money entering or leaving one **Wallet**.
_Avoid_: Entry, record, expense

**Transfer**:
A movement of money between two **Wallets**, made of two linked **Transactions**.
_Avoid_: Exchange, move

**Category**:
What a **Transaction** was for, such as Groceries or Salary. It belongs to one **Account** and can be used in any of that Account's **Wallets**.
_Avoid_: Tag, label, budget

**Subcategory**:
A **Category** that sits under another **Category**, such as Restaurants under Food.
_Avoid_: Child category, nested category

**Backup**:
A file a person saves that holds all their **Wallets**, **Categories** and **Transactions** as they were at that moment.
_Avoid_: Export, snapshot

**Restore**:
Returning all **Wallets**, **Categories** and **Transactions** to how they were in a **Backup**; anything added since is deleted.
_Avoid_: Import, merge

**Sync Problem**:
An edit that could not be added to the person's **Account** and is kept on their device until they deal with it. An edit still waiting to be sent is not one.
_Avoid_: Sync error, failed edit
