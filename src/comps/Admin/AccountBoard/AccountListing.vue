<script setup lang="ts">
import { AccountCreate, AccountDelete, AccountGetPaged, AccountModify, AccountRestore } from '@/api'
import type { AccountExtended } from '@/types/infer/entities'
import { ApiError } from '@/types/infer/errs'
import type { RequestAccountCreate, RequestAccountModify } from '@/types/infer/req'
import { useInfiniteScroll } from '@vueuse/core'
import { computed, defineAsyncComponent, ref, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import AccountItem from './AccountItem.vue'

const router = useRouter()

const AccountCreationView = defineAsyncComponent(() => import('./AccountCreationView.vue'))
const accountCreationOpened = ref<boolean>(false)

const accountList = ref<AccountExtended[]>([])

const orderBy = ref<string>('name')
const filterBy = ref<string>('name')
const filterValue = ref<string>('')

const isSubmitting = ref<boolean>(false)

const preparedList = computed<AccountExtended[]>(() => {
  const fv = filterValue.value.trim()
  const compareStr = (a: string, b: string): number => {
    return a > b ? 1 : a < b ? -1 : 0
  }
  return accountList.value
    .sort((a: AccountExtended, b: AccountExtended) => {
      switch (orderBy.value) {
        case 'id':
          return compareStr(a.id.toLowerCase(), b.id.toLowerCase())
        case 'name':
          return compareStr(a.name.toLowerCase(), b.name.toLowerCase())
        case 'email':
          return compareStr(a.email.toLowerCase(), b.email.toLowerCase())
        case 'role':
          return compareStr(a.role.toLowerCase(), b.role.toLowerCase())
        default:
          return 0
      }
    })
    .filter((v) => {
      switch (filterBy.value) {
        case 'id':
          return v.id.toLowerCase().includes(fv)
        case 'role':
          return v.role.toLowerCase().includes(fv)
        case 'email':
          return v.email.toLowerCase().includes(fv)
        case 'name':
          return v.name.toLowerCase().includes(fv)
      }
    })
})

const currentPage = ref<number>(0)
const totalPages = ref<number>(1)
const pageLimit = 100

async function updateAccountList() {
  try {
    const data = await AccountGetPaged(
      filterBy.value,
      filterValue.value,
      orderBy.value,
      false,
      currentPage.value + 1,
      pageLimit,
    )
    accountList.value = accountList.value.concat(data.accounts)
    currentPage.value = data.currentPage
    totalPages.value = data.totalPages
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown error')
    }
  }
}

const scrollView = useTemplateRef('scroll-view')
const { reset } = useInfiniteScroll(
  scrollView,
  () => {
    updateAccountList()
  },
  {
    distance: pageLimit,
    canLoadMore: () => currentPage.value < totalPages.value,
  },
)

function resetList() {
  accountList.value = []
  reset()
}

async function createAccount(role: string, name: string, email: string, password: string) {
  try {
    isSubmitting.value = true
    const payload: RequestAccountCreate = {
      role: role,
      name: name,
      email: email,
      password: password,
    }
    const data = await AccountCreate(payload)
    const acc: AccountExtended = {
      id: data.accountId,
      role: role,
      name: name,
      email: email,
      isDeleted: false,
    }
    accountList.value.push(acc)
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown error')
    }
  } finally {
    isSubmitting.value = false
  }
}

async function modifyAccount(id: string, role: string, name: string, email: string) {
  try {
    const payload: RequestAccountModify = {
      role: role,
      name: name,
      email: email,
    }
    await AccountModify(id, payload)
    const index = accountList.value.findIndex((item) => item.id === id)
    if (index === -1 || !accountList.value[index]) return
    const acc = accountList.value[index]
    if (role !== '') acc.role = role
    if (name !== '') acc.name = name
    if (email !== '') acc.email = email
    accountList.value[index] = acc
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown error')
    }
  }
}

async function deleteAccount(id: string) {
  try {
    await AccountDelete(id)
    const index = accountList.value.findIndex((item) => item.id === id)
    if (index === -1 || !accountList.value[index]) return
    accountList.value[index].isDeleted = true
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown error')
    }
  }
}

async function restoreAccount(id: string) {
  try {
    await AccountRestore(id)
    const index = accountList.value.findIndex((item) => item.id === id)
    if (index === -1 || !accountList.value[index]) return
    accountList.value[index].isDeleted = false
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown error')
    }
  }
}
</script>

<template>
  <div class="root">
    <h1>Accounts Management</h1>
    <dl class="panel">
      <div>
        <dt>Order by:</dt>
        <dd>
          <select v-model="orderBy">
            <option value="id">Default</option>
            <option value="role">Role</option>
            <option value="name">Name</option>
            <option value="email">Email</option>
          </select>
        </dd>
      </div>
      <div>
        <dt>Filter by:</dt>
        <dd>
          <select v-model="filterBy">
            <option value="name">Name</option>
            <option value="email">Email</option>
            <option value="role">Role</option>
            <option value="id">ID</option>
          </select>
        </dd>
      </div>
      <div>
        <dt>Search:</dt>
        <dd><input type="search" v-model="filterValue" /></dd>
      </div>
      <div class="spacer"></div>
      <button @click="accountCreationOpened = !accountCreationOpened">
        {{ accountCreationOpened ? 'Cancel creation' : 'Create account' }}
      </button>
      <button @click="router.back()">Go back</button>
    </dl>
    <AccountCreationView
      class="acc-creation"
      v-if="accountCreationOpened"
      @create="createAccount"
      :isSubmitting="isSubmitting"
    />
    <div class="listing" ref="scroll-view">
      <AccountItem
        class="item"
        @save="modifyAccount"
        @delete="deleteAccount"
        @restore="restoreAccount"
        v-for="acc in preparedList"
        :key="acc.id"
        :id="acc.id"
        :role="acc.role"
        :name="acc.name"
        :email="acc.email"
        :isDeleted="acc.isDeleted"
      />
    </div>
  </div>
</template>

<style lang="css" scoped>
.root {
  margin: 0.5rem;
  border: var(--border-width) solid var(--color-border);
}

h1 {
  background-color: var(--color-text);
  padding: 0.5rem;
  margin-left: 1rem;
  margin-right: 1rem;
  color: var(--color-bg);
  border-radius: var(--border-radius);
}

dl {
  display: flex;
  flex-direction: row;
  gap: 0.5rem;
  background-color: var(--color-text);
  color: var(--color-bg);
  margin: 0 1rem;
  padding: 0.5rem;
  border-radius: var(--border-radius);
}

dl div {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  text-align: center;
}

.spacer {
  flex: auto;
}

dd {
  margin: 0;
}

dt {
  font-weight: bold;
}

.acc-creation {
  margin: 1rem auto;
}

input,
select {
  background-color: var(--color-bg);
  border-radius: var(--border-radius);
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
}

button {
  background-color: var(--color-bg);
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
  font-weight: bold;
}

button:hover {
  background-color: var(--color-text);
  color: var(--color-bg);
  border-color: var(--color-bg);
}

.listing {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  gap: 1rem;
  min-height: 1rem;
  padding: 1rem;
}

.listing .item {
  height: 4rem;
}
</style>
