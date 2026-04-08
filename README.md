 JS-Assignment

 Assignment 4 – JavaScript

This repository contains solutions to 6 questions using basic JavaScript concepts like:

* prompt()
* alert()
* if-else
* loops (for, while)
* basic math and string operations

---

## Files

* q1.js – Digit Gatekeeper
* q2.js – Roll-Seed Lock
* q3.js – Mirror Corridor
* q4.js – Fare Calculator
* q5.js – Skipping Numbers
* q6.js – Contest Score Judge

---

 Question 1: Digit Gatekeeper

**Approach:**
Loop from L to R and check:

* divisible by K
* no digit is 0
* sum of digits is prime

**Time Complexity:** O(N)

---

 Question 2: Roll-Seed Lock

**Approach:**
Repeat 3 times:

* even → divide by 2 and add seed
* odd → multiply by 3 and subtract seed
  Then check conditions

**Time Complexity:** O(1)

---

 Question 3: Mirror Corridor

**Approach:**
Try values of X from 0 to 100000 and find:

* palindrome number
* divisible by K

**Time Complexity:** O(N)

---

## Question 4: Fare Calculator

**Approach:**
Apply all rules step-by-step and round to nearest multiple of 5

**Time Complexity:** O(1)

---

## Question 5: Skipping Numbers

**Approach:**
Keep adding numbers (skip multiples of seed+2) until sum ≥ N

**Time Complexity:** O(N)

---

## Question 6: Contest Score Judge

**Approach:**
Calculate score and apply rules, then check PASS/FAIL

**Time Complexity:** O(1)

---

## How to Run

* Open file in browser console or link with HTML
* Enter input using prompt()
* Output will show using alert()

---

 Author

Aditya Singh
SAU/FET/BTECH(CSE)/2025/017
