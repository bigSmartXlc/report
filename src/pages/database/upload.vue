<template>
  <div class="seabackground">
    <div class="search-result">
      <div class="search-title">
        <div :class="active==1?'active_tab':'inactive_tab'" @click="changeTab(1)">
          上传物种数据库
          <div class="selected_line"></div>
        </div>
        <div style="margin: 0 29px;border-left:2px solid #D4D4D4;height: 20px;"></div>
        <div :class="active!=1?'active_tab':'inactive_tab'" @click="changeTab(2)">
          上传分子指纹标签数据库
          <div class="selected_line"></div>
        </div>
      </div>
      <div class="form-container">
        <el-form :model="form" :rules="rules" ref="formRef" >
          <el-form-item prop="features">
            <el-input v-model="form.features" class="form-label" style="width: 420px;margin-left: 0;">
              <template #prepend><div>物种名称<span>*</span></div></template>
            </el-input>
          </el-form-item>
          <el-form-item prop="species_name">
            <div style="display: flex;align-items: center;"  class="form-label">
              <div style="line-height: 38px;width: 109px;background-color: #f5f7fa;border-radius: 4px 0 0 4px;border:1px solid #dcdfe6;border-right: none;">{{ active==1?'物种特征':'分子特征'}}<span style="color: red;">*</span></div>
              <el-select
                v-model="form.species_name"
                :placeholder="active==1?'选择物种特征':'选择分子特征'"
                clearable
                style="width: 310px;height: 40px;"
                id="special"
              >
                <el-option v-if="active==1" v-for="(value, key) in fealist" :key="key" :label="value" :value="key" />
                <el-option v-if="active==2" v-for="(value, key) in molist" :key="key" :label="value" :value="key" />
              </el-select>
            </div>
          </el-form-item>
          <el-form-item prop="ext">
            <el-input
              v-model="form.ext"
              style="width: 420px;height: 150px;"
              type="textarea"
              placeholder="请输入备注信息"
            />
          </el-form-item>
          <el-form-item>
            <div style="width:398px;padding: 10px;display: flex;justify-content: center;align-items: center;border: 1px solid #E8E8E8;border-radius: 4px;flex-wrap: wrap;height: 150px;">
              <el-upload v-model:file-list="fileList" action="#" list-type="picture-card" :auto-upload="false" :limit="1" :on-exceed="handleExceed" :on-before="beforeUpload">
                <el-icon><Plus /></el-icon>
                <template #file="{ file }">
                  <div style="width: 80px;height: 80px;">
                    <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" width="80" height="80" />
                    <span class="el-upload-list__item-actions">
                      <span
                        class="el-upload-list__item-preview"
                        @click="handlePictureCardPreview(file)"
                      >
                        <el-icon><zoom-in /></el-icon>
                      </span>
                      <span
                        v-if="!disabled"
                        class="el-upload-list__item-delete"
                        @click="handleRemove(file)"
                      >
                        <el-icon><Delete /></el-icon>
                      </span>
                    </span>
                  </div>
                </template>
              </el-upload>
              <span style="font-size: 12px;color:#D4D4D4;text-align: center;width: 100%;line-height: 12px;">支持扩展名:.jpg .png .jpeg…</span>
            </div>
          </el-form-item>
          <el-form-item>
            <el-button @click="resetForm('formRef')" class="reset-btn">清空条件</el-button>
            <el-button type="primary" @click="submitForm('formRef')" class="submit-btn">提交数据库</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
  <el-dialog v-model="dialogVisible">
    <img w-full :src="dialogImageUrl" alt="Preview Image" />
  </el-dialog>
</template>

<script>
import { ref,watch,onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { uploadForm,uploadForm2,getFeatureList } from '../../api/reports'
import { useRoute } from 'vue-router';

import { ElIcon } from 'element-plus'
import { Plus,Delete,ZoomIn } from '@element-plus/icons-vue';

export default {
  name: 'MyForm',
  components: {
    ElIcon,
    [Plus.name]: Plus,
    [Delete.name]: Delete,
    [ZoomIn.name]:ZoomIn
  },
  setup() {
    const route = useRoute()
    const active = ref(1)
    const form = ref({
      features: '',
      species_name: '',
      ext:'',
      img_url: null, // To store the file object
    });

    const fealist = ref({})
    const molist = ref({})
    async function getFeaList(){
      fealist.value = {}
      let summary = await getFeatureList(form.value)
      fealist.value = summary.data.feature
      molist.value = summary.data.molecular
    }

    const fileList = ref([]);

    const formRef = ref(null);

    const rules = {
      features: [
        { required: true, message: '请输入值', trigger: 'blur' },
      ],
      species_name: [
        { required: true, message: '请输入值', trigger: 'blur' },
      ],
    };

    const beforeUpload = (file) => {
      const isImage = file.type.startsWith('image/');
      const isLt2M = file.size / 1024 / 1024 < 2;
 
      if (!isImage) {
        ElMessage.error('上传文件只能是图片！');
      }
      if (!isLt2M) {
        ElMessage.error('上传图片大小不能超过 2MB!');
      }
 
      return isImage && isLt2M;
    };

    const handleExceed = (files, fileList) => {
      ElMessage.warning(`文件最多上传 ${files.length}个.`);
    };
    
    async function getResponse(formData){

      if(active.value==1){
        let result = await uploadForm(formData)
        if(result.code==0){
          ElMessage.success('上传成功');
        }
      }else{
        let result = await uploadForm2(formData)

        if(result.code==0){
          ElMessage.success('上传成功');
        }
      }
    }

    const submitForm = async (formName) => {
      formRef.value.validate((valid) => {
        if (valid) {
          const formData = new FormData();
          formData.append('species_name', form.value.features);
          formData.append('features', form.value.species_name);
          formData.append('ext', form.value.ext);
          if (fileList.value[0]) {
            formData.append('img_url', fileList.value[0].raw);
          }

          getResponse(formData)
          
          // Optionally, you can clear the form here
          form.value.features = '';
          form.value.species_name = '';
          form.value.ext = '';
          form.value.img_url = null;
          fileList.value = [];
        } else {
          return false;
        }
      });
    };

    const resetForm = (formName) => {
      formRef.value.resetFields();
      fileList.value = [];
    };

    const dialogImageUrl = ref('')
    const dialogVisible = ref(false)
    const disabled = ref(false)
    const handleRemove = (file) => {
      fileList.value = [];
    }

    const handlePictureCardPreview = (file) => {
      dialogImageUrl.value = file.url
      dialogVisible.value = true
    }
    function changeTab(v){
      active.value = v
    }

    onMounted(() => {
      getFeaList()
    });

    return {
      active,
      form,
      fileList,
      formRef,
      rules,
      fealist,
      molist,
      dialogImageUrl,
      dialogVisible,
      disabled,
      fileList,
      beforeUpload,
      handleExceed,
      submitForm,
      resetForm,
      handleRemove,
      handlePictureCardPreview,
      changeTab
    };
  },
};
</script>

<style scoped>
::v-deep .el-table th {
  white-space: nowrap;
  min-width: fit-content;
}
.seabackground{
  background-image: url(@/assets/images/date_bg.png);
  background-size: cover;
  width: 100vw;
  min-height: calc(100vh - 273px);
  padding:20px 0;
}
.search-result{
  margin:0 auto;
  background-color: #fff;
  width: 1360px;
  padding:23px 20px;
  min-height: calc(100vh - 328px);
}
.search-result .search-title{
  font-weight: bold;
  font-size: 20px;
  line-height: 20px;
  color: #333333;
  display:flex;
  justify-content: start;
  justify-items: center;
  margin-bottom: 73px;
}
.active_tab{
  color:#333333;
  position: relative;
  cursor: pointer;
}
.active_tab .selected_line{
  height:3px;
  width:50px;
  background-color: #3564A8;
  position: absolute;
  bottom: -15px;
  left: calc(50% - 25px);
}
.inactive_tab{
  color:#D4D4D4;
  position: relative;
  cursor: pointer;
}
.inactive_tab .selected_line{
  display: none;
}
.form-container{
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 372px);
}
.form-label div{
  color:#333333;
  width: 70px;
  line-height: 40px;
  padding: 0;
  text-align: center;
}
.form-label span{
  color:red;
}
.file-drag{
  width: 420px;
  height: 150px;
}
.el-upload-dragger .el-icon--upload{
  line-height: 53px;
  margin-bottom: 0;
}
::v-deep .el-upload-dragger {
  padding: 10px;
}
.reset-btn, .submit-btn{
  width: 130px;
  height: 38px;
  line-height: 38px;
  font-size: 14px;
  border-radius: 4px;
}
.reset-btn{
  background-color: #F0F2F5;
  color: #535A6D;
  border: 1px solid #F0F2F5;
}
.submit-btn{
  background-color: #3564A8;
  color: #FFFFFF;
  border: 1px solid #3564A8;
}
::v-deep .el-form-item__content{
  justify-content: center;
}
::v-deep .el-textarea__inner{
  height: 150px;
}
::v-deep .el-select__wrapper{
  border-radius: 0 4px 4px 0;
  min-height: 40px;
}
::v-deep .el-upload--picture-card{
  width: 80px;
  height: 80px;
  margin-bottom: 10px;
}
::v-deep .is-ready{
  width: 80px;
  height: 80px;
  margin-bottom: 10px;
}
@media (max-width: 1920px) { /* 你可以根据需要调整这个断点 */
  .search-result{
    width: 1160px;
  }
}
</style>