<template>
  <div>
    <div style="display: flex;justify-content: start;align-items: center;cursor: pointer;margin-bottom: 29px;" @click="navigateToTarget('/database')">
      <img src="@/assets/images/index_logo@2x.png" class="logo" />
      <div class="logo-title">
        长江水产品溯源数据库
        <div>Yangtze River aquatic products Traceability Database</div>
      </div>
    </div>
    <el-form :model="dataForm" :rules="rules" ref="registerForm">
      <el-form-item prop="name">
        <el-input v-model="dataForm.name" class="input-style" placeholder="输入用户名" />
      </el-form-item>
      <el-form-item prop="paswd">
        <el-input v-model="dataForm.paswd" class="input-style" placeholder="输入密码" type="password" show-password/>
      </el-form-item>
      <el-form-item>
        <Vcode :show="isShow" @success="onSuccess" @close="onClose" />
        <el-button @click="submitForm('registerForm')" class="blue-btn">登录</el-button>
      </el-form-item>
      <el-form-item prop="check">
        <div class="register-div">
          <el-checkbox v-model="dataForm.check">同意</el-checkbox>
          <el-link style="color: #3564A8;text-decoration: underline;" @click.stop="openAgreement(2)">用户协议</el-link>
          <span :class="!dataForm.check?'span-selected':'register-span'">和</span>
          <el-link style="color: #3564A8;text-decoration: underline;" @click.stop="openAgreement(1)">隐私政策</el-link>
          <router-link to="/register" style="color: #3564A8;font-size: 14px;text-decoration: none;display: none;">立即注册</router-link>
        </div>
      </el-form-item>
    </el-form>
    <el-dialog
      v-model="dialogVisible"
      width="1200"
      tips="隐私协议"
      style="max-height: 50vh;"
    >
      <div style="height: 45vh;overflow-y: scroll;">
        <Privacy v-if="agreement_type===1" />
        <Agreement v-else />
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { ref } from 'vue';
import { loginAPI } from '../../api/reports'
import { ElMessage } from 'element-plus';
import Vcode from "vue3-puzzle-vcode";
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import Privacy from '@/components/privacy.vue';
import Agreement from '@/components/agreement.vue';

export default {
  name: 'Login',
  components:{
    Vcode,
    Privacy,
    Agreement
  },
  setup() {
    const router = useRouter()
    const userStore = useUserStore()
    const dialogVisible = ref(false)
    const agreement_type = ref(1)
    const dataForm = ref({
      name: '',
      paswd: '',
      check: true,
    })
    function openAgreement(v){
      dialogVisible.value = true
      agreement_type.value = v
    }

    const validateAgreement = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请同意条款'));
      } else {
        callback();
      }
    };

    const rules = {
      name: [
        { required: true, message: '请输入用户名', trigger: 'blur' }
      ],
      paswd: [
        { required: true, message: '请输入密码', trigger: 'blur' }
      ],
      check: [
        { required: true, type: 'boolean', message: '请同意条款', trigger: 'change' },
        { validator: validateAgreement, trigger: 'change' }
      ]
    };

    const registerForm = ref(null);
    const submitForm = (formName) => {
      registerForm.value.validate((valid) => {
        if (valid) {
          isShow.value = true;
        }
      })
    };

    async function login(){
      let params = {
        name: dataForm.value.name,
        paswd: dataForm.value.paswd,
      }
      let summary = await loginAPI(params)
      if(summary.code==0){
        userStore.login(summary.data);
        ElMessage({
          message: '登陆成功3秒即将跳转至首页。',
          type: 'success',
        })
        setTimeout(() => {
          router.push('/database')
        }, 3000) // 5秒后跳转
      }else{
        ElMessage({
          message: summary.data.message,
          type: 'warning',
        })
      }
    }

    const isShow = ref(false);

    const onShow = () => {
      submitForm('registerForm')
    };

    const onClose = () => {
      isShow.value = false;
    };

    const onSuccess = () => {
      onClose(); // 验证成功，手动关闭模态框
      login()
    };

    function navigateToTarget(target) {
      router.push({ 
        path: target
      });
    }

    return {
      dataForm,
      rules,
      registerForm,
      isShow,
      dialogVisible,
      agreement_type,
      onShow,
      onClose,
      onSuccess,
      submitForm,
      openAgreement,
      navigateToTarget
    };
  },
};
</script>
<style scoped>
.register-span{
  color: #999999;
  font-weight: 500;
}
.span-selected{
  color:#606266;
  font-weight: 500;
}
.input-style{
  width: 380px;
  height: 40px;
  background: #F8F8F8;
  border-radius: 4px;
}
::v-deep .el-input__wrapper{
  background: #F8F8F8;
  border-radius: 4px;
}
.blue-btn{
  width: 380px;
  height: 40px;
  background: #3564A8;
  border-radius: 4px;
  font-size: 14px;
  color: #FFFFFF;
}
.register-div{
  width: 380px;
  display: flex;
  justify-content: start;
  align-items: center;
}
::v-deep .el-checkbox__input.is-checked+.el-checkbox__label{
  color:#999999;
}
::v-deep .el-checkbox__input.is-checked .el-checkbox__inner{
  background-color: #3564A8;
  border-color: #3564A8;
}
.logo-title{
  color:#333333;
  font-size: 27px;
}
.logo-title div{
  color:#999999;
  font-size: 12px;
  margin-top: 6px;
}
.logo{
  width: 85px;
  height:100%;
  margin-right:22px;
}
</style>