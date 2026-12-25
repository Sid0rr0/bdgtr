# bdgtr

A personal finance app for recording where money sits and how it moves.

## Language

**Wallet**:
One place money sits, such as a bank account, a card or cash, with its own balance and a single currency. It has one or more **Members**.
_Avoid_: Account, bank account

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
