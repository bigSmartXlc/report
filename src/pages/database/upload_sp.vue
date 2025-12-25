<template>
  <div class="seabackground">
    <div class="search-result">
      <div class="search-title">查证溯源</div>
      <div class="download_list">
        <a href="http://47.96.130.254:8112/storage/查证溯源平台使用说明.docx" >使用说明下载</a>
        <a href="http://47.96.130.254:8112/storage/example.xlsx" >example.xlsx下载</a>
      </div>
      <div class="form-container">
        <el-form :model="form" :rules="rules" ref="formRef" >
          <el-form-item prop="task_number">
            <el-input v-model="form.task_number" class="form-label" style="width: 420px;margin-left: 0;">
              <template #prepend><div>任务编号<span>*</span></div></template>
            </el-input>
          </el-form-item>
          <el-form-item prop="species_type">
            <div style="display: flex;align-items: center;"  class="form-label">
              <div style="line-height: 38px;width: 109px;background-color: #f5f7fa;border-radius: 4px 0 0 4px;border:1px solid #dcdfe6;border-right: none;">溯源类别<span style="color: red;">*</span></div>
              <el-select
                v-model="form.species_type"
                placeholder="选择溯源类别"
                clearable
                style="width: 310px;height: 40px;"
                id="special"
              >
                <el-option v-for="(value, key) in fealist" :key="key" :label="value" :value="key" />
              </el-select>
            </div>
          </el-form-item>
          <el-form-item>
            <div style="width:398px;padding: 10px;display: flex;justify-content: center;align-items: center;border: 1px solid #E8E8E8;border-radius: 4px;flex-wrap: wrap;height: 150px;">
              <el-upload v-model:file-list="fileList" action="#" list-type="picture-card" :auto-upload="false" :limit="1" :on-change="beforeUpload" :on-exceed="handleExceed">
                <el-icon><Plus /></el-icon>
                <template #file="{ file }">
                  <div style="width: 80px;height: 80px;">
                    <img class="el-upload-list__item-thumbnail" src="@/assets/images/table.png" alt="" width="80" height="80" />
                    <span class="el-upload-list__item-actions">
                      <!-- <span
                        class="el-upload-list__item-preview"
                        @click="handlePictureCardPreview(file)"
                      >
                        <el-icon><zoom-in /></el-icon>
                      </span> -->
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
              <span style="font-size: 12px;color:#D4D4D4;text-align: center;width: 100%;line-height: 12px;">支持扩展名:.xlsx .xls .csv…</span>
            </div>
          </el-form-item>
          <el-form-item v-loading="btn_loading">
            <el-button @click="resetForm('formRef')" class="reset-btn">清空条件</el-button>
            <el-button type="primary" @click="submitForm('formRef')" class="submit-btn">提交溯源</el-button>
          </el-form-item>
        </el-form>
      </div>
      <div class="uploadsResult" v-if="showResult">
        <div class="inlineResult">
          <span>查看结果</span><a :href="'http://'+upload_result.result.url" href="" >点击下载</a>
          <span>下载结果</span><a :href="'http://'+upload_result.zip.url" >点击下载</a>
        </div>
        <div class="pdfResult">
          <div><span>证书名称</span><span>操作</span></div>
          <div v-for="(value,key) in upload_result.pdf"><span>{{key}}</span><a :href="'http://'+value" target="_blank">点击下载</a></div>
        </div>
      </div>
      <div>
        <img src="@/assets/images/dete_bg.png" />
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
import { uploadForm5,getFeatureList } from '../../api/reports'
import { useRoute } from 'vue-router';

import { ElIcon } from 'element-plus'
import { Plus,Delete,ZoomIn,FolderOpened } from '@element-plus/icons-vue';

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
    const title = ref('上传数据库')
    const form = ref({
      task_number: '',
      species_type: '',
      img_url: null, // To store the file object
    });

    const fealist = ref({})
    async function getFeaList(){
      fealist.value = {
        "野生/养殖": "野生/养殖",
        "产地溯源": "产地溯源",
      }
      // let summary = await getFeatureList(form.value)
      // fealist.value = summary.data.molecular
    }

    const fileList = ref([]);

    const formRef = ref(null);
    const upload_result = ref({})
    const showResult = ref(false)
    const btn_loading = ref(false)
    const rules = {
      task_number: [
        { required: true, message: '请输入值', trigger: 'blur' },
      ],
      species_type: [
        { required: true, message: '请输入值', trigger: 'blur' },
      ],
    };

    function beforeUpload (file) {
      const isExcel = /\.(xlsx|xls|csv)$/i.test(file.name);
      const isImage =  /\.(jpg|png|jpeg)$/i.test(file.name);
      const isLt2M = file.size / 1024 / 1024 < 2;
 
      if (!isImage && !isExcel) {
        ElMessage.error('上传文件只能是xls,xlsx,csv,图片类！');
        handleRemove(file)
      }
      else if (!isLt2M) {
        ElMessage.error('文件太大文案：超过 2m请联系管理员上传！');
        handleRemove(file)
      }
    };

    const handleExceed = (files, fileList) => {
      ElMessage.warning(`文件最多上传 ${files.length}个.`);
    };
    
    async function getResponse(formData){
      let result = await uploadForm5(formData)
      if(result.data.status==0){
        showResult.value = true
        ElMessage.success('上传成功');
        upload_result.value = result.data
      }else{
        ElMessage.error(result.data.msg);
      }
      btn_loading.value = false
    }

    const submitForm = async (formName) => {
      formRef.value.validate((valid) => {
        if (valid) {
          btn_loading.value = true
          const formData = new FormData();
          formData.append('task_number', form.value.task_number);
          formData.append('species_type', form.value.species_type);
          if (fileList.value[0]) {
            formData.append('img_url', fileList.value[0].raw);
          }

          getResponse(formData)
          
          // Optionally, you can clear the form here
          form.value.task_number = '';
          form.value.species_type = '';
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

    onMounted(() => {
      getFeaList()
    });

    return {
      form,
      fileList,
      formRef,
      upload_result,
      showResult,
      btn_loading,
      rules,
      title,
      fealist,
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
    };
  },
};
</script>

<style scoped>
  .download_list{
    width: 160px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    position: absolute;
    top: 60px;
    left: 20px;
  }
.uploadsResult{
  max-width: 420px;
  margin: 0 auto;
}
.uploadsResult>.inlineResult{
  display: flex;
  justify-content: space-between;
}
.uploadsResult>.inlineResult>span{
      font-size: 14px;
    color: #ffffff;
    background-color: #3564a8;
    padding: 1px 5px;
    border-radius: 5px;
}
.uploadsResult>.inlineResult>a{
  text-decoration: underline;
  color: #3564A8;
}
.uploadsResult>.pdfResult{
  padding:20px 0;
}
.uploadsResult>.pdfResult>div{
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
}
.uploadsResult>.pdfResult>div>a{
  text-decoration: underline;
  color: #3564A8;
}
.seabackground{
  background-image: url(@/assets/images/date_bg.png);
  background-size: cover;
  width: 100vw;
  min-height: calc(100vh - 273px);
  padding:20px 0;
}
.search-result{
  position: relative;
  margin:0 auto;
  background-color: #fff;
  width: 1360px;
  padding:23px 20px;
  min-height: calc(100vh - 328px);
}
.search-result .search-title{
  width: 180px;
  height: 20px;
  line-height: 20px;
  font-weight: bold;
  font-size: 20px;
  color: #333333;
  border-left:2px solid #3564A8;
  padding-left: 11px;
  margin-bottom: 24px;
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