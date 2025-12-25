<template>
  <div>
    <div class="register-title">
      注册账号
    </div>
    <div class="register-subtitle">请输入手机号或邮箱进行注册，密码长度需8-20位，包含至少1个特殊符号或1个数字</div>
    <el-form :model="dataForm" :rules="rules" ref="registerForm">
      <el-form-item prop="name">
        <el-input v-model="dataForm.name" class="input-style" placeholder="输入用户名" />
      </el-form-item>
      <el-form-item prop="paswd">
        <el-input v-model="dataForm.paswd" class="input-style" placeholder="输入密码" type="password" show-password/>
      </el-form-item>
      <el-form-item prop="confirmPassword">
        <el-input v-model="dataForm.confirmPassword" class="input-style" placeholder="确认密码" type="password" show-password/>
      </el-form-item>
      <el-form-item prop="phone">
        <el-input v-model="dataForm.phone" class="input-style" placeholder="输入手机号" />
      </el-form-item>
      <el-form-item prop="email">
        <el-input v-model="dataForm.email" class="input-style" placeholder="输入邮箱" />
      </el-form-item>
      <el-form-item>
        <Vcode :show="isShow" @success="onSuccess" @close="onClose" />
        <el-button @click="submitForm('registerForm')" class="blue-btn">确定</el-button>
      </el-form-item>
      <el-form-item prop="check">
        <div class="register-div">
          <el-checkbox v-model="dataForm.check">同意用户协议和隐私政策</el-checkbox>
          <router-link to="/register" style="color: #3564A8;font-size: 14px;text-decoration: none;display: none;">立即注册</router-link>
        </div>
      </el-form-item>
    </el-form>
  </div>
  
</template>
<script>
import { ref } from 'vue';
import { registerAPI } from '../../api/reports'
import { ElMessage } from 'element-plus';
import Vcode from "vue3-puzzle-vcode";
import { useRouter } from 'vue-router';

export default {
  name: 'Login',
  components:{
    Vcode
  },
  setup() {
    const router = useRouter()
    const dataForm = ref({
      name: '',
      paswd: '',
      confirmPassword: '',
      phone: '',
      email: '',
      agreement:false
    })

    const validateConfirmPassword = (rule, value, callback) => {
      if (value !== dataForm.value.paswd) {
        callback(new Error('2次密码输入不一致'));
      } else {
        callback();
      }
    };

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
        { required: true, message: '请输入密码', trigger: 'blur' },
        { pattern: /^(?=.*[!@#$%^&*(),.?":{}|<>]|\d).{8,20}$/, message: '密码长度需8-20位，包含至少 1个特殊符号或1个数字', trigger: 'blur' }
      ],
      confirmPassword: [
        { required: true, message: '请确认密码', trigger: 'blur' },
        { validator: validateConfirmPassword, trigger: 'blur' }
      ],
      phone: [
        { required: true, message: '请输入手机号', trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
      ],
      email: [
        { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '请输入正确的邮箱', trigger: 'blur' }
      ],
      agreement: [
        { required: true, type:'boolean', message: '请同意条款', trigger: 'change' },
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

    async function register(){
      let summary = await registerAPI(dataForm.value)
      if(summary.code==0){
        ElMessage({
          message: '注册成功3秒将跳转至登陆页面。',
          type: 'success',
        })
        setTimeout(() => {
          router.push('/login')
        }, 3000) // 5秒后跳转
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
      register()
    };

    return {
      dataForm,
      rules,
      registerForm,
      isShow,
      onShow,
      onClose,
      onSuccess,
      submitForm
    };
  },
};
</script>
<style scoped>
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
.register-title{
  width: 108px;
  height: 27px;
  font-weight: bold;
  font-size: 27px;
  color: #333333;
  margin-bottom: 15px;
}
.register-subtitle{
  width: 380px;
  font-size: 14px;
  color: #999999;
  line-height: 20px;
  margin-bottom: 31px;
}
.register-div{
  width: 380px;
  display: flex;
  justify-content: space-between;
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