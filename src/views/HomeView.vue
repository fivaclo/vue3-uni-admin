<script setup lang="ts">
interface User {
  date: string
  name: string
  address: string
}

const tableData: User[] = [
  {
    date: '2016-05-02',
    name: '王小虎',
    address: '上海市普陀区金沙江路 1518 弄',
  },
  {
    date: '2016-05-04',
    name: '张三',
    address: '上海市普陀区金沙江路 1519 弄',
  },
  {
    date: '2016-05-01',
    name: '李四',
    address: '上海市普陀区金沙江路 1520 弄',
  },
]
</script>

<template>
  <main>
    <h1>Home</h1>

    <section class="card">
      <h2>Element Plus 表格 & 图标示例</h2>

      <el-table :data="tableData" border style="width: 100%">
        <el-table-column prop="date" label="日期" width="180" />
        <el-table-column prop="name" label="姓名" width="180" />
        <el-table-column prop="address" label="地址" />
        <el-table-column label="操作" width="160">
          <template #default>
            <el-button type="primary" link>
              <el-icon>
                <Edit />
              </el-icon>
              编辑
            </el-button>
            <el-button type="danger" link>
              <el-icon>
                <Delete />
              </el-icon>
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </main>
</template>

<style scoped lang="scss">
.card {
  padding: 16px;
  margin-top: 16px;
  border-radius: 8px;
  background-color: $app-bg-color;

  h2 {
    margin-bottom: 12px;
  }
}
</style>
