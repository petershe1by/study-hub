#include <stdio.h>
#include <string.h>
typedef struct {int year,month,day;} Date;
int valid(Date d){
    int days[]={0,31,28,31,30,31,30,31,31,30,31,30,31};
    int y=d.year;
    if(y<1 || d.month<1 || d.month>12) return 0;
    if(y%400==0 || (y%4==0 && y%100!=0)) days[2]=29;
    return d.day>=1 && d.day<=days[d.month];
}
int echoFile(void){
    FILE *f=fopen("lab4-text.txt","wx");
    if(!f) return 0;
    int ch;
    while((ch=getchar())!=EOF && ch!='#'){
        if(fputc(ch,f)==EOF){ fclose(f); return 0; }
    }
    if(fclose(f)!=0 || ch==EOF) return 0;
    f=fopen("lab4-text.txt","r");
    if(!f) return 0;
    while((ch=fgetc(f))!=EOF) putchar(ch);
    int ok=!ferror(f);
    return fclose(f)==0 && ok;
}
typedef struct {
    char ID[20],name[30];
    int age;
    double score;
} Student;
void show(const Student a[],int n){
    for(int i=0;i<n;i++)
        printf("%s %s %d %.2f\n",a[i].ID,a[i].name,a[i].age,a[i].score);
}
int CreateFile(const Student a[],int n){
    FILE *f=fopen("lab4-info.dat","wbx");
    if(!f) return 0;
    size_t k=fwrite(a,sizeof a[0],n,f);
    return fclose(f)==0 && k==(size_t)n;
}
int ReadOut(Student a[],int n){
    FILE *f=fopen("lab4-info.dat","rb");
    if(!f) return 0;
    size_t k=fread(a,sizeof a[0],n,f);
    if(fclose(f)!=0 || k!=(size_t)n) return 0;
    show(a,n);
    return 1;
}
void Sort(Student a[],int n){
    for(int end=n-1;end>0;end--)
        for(int j=0;j<end;j++)
            if(a[j].score<a[j+1].score){
                Student t=a[j]; a[j]=a[j+1]; a[j+1]=t;
            }
}
int main(void){
    Date d;
    char line[128],extra;
    int n;
    Student a[40]={0};
    do {
        if(!fgets(line,sizeof line,stdin)) return 1;
    } while(sscanf(line,"%d%d%d %c",&d.year,&d.month,&d.day,&extra)!=3
            || !valid(d));
    printf("%04d-%02d-%02d\n",d.year,d.month,d.day);
    if(!echoFile()) return 1;
    puts("");
    if(scanf("%d",&n)!=1 || n<0 || n>40) return 1;
    for(int i=0;i<n;i++)
        if(scanf("%19s%29s%d%lf",a[i].ID,a[i].name,
                 &a[i].age,&a[i].score)!=4) return 1;
    if(!CreateFile(a,n) || !ReadOut(a,n)) return 1;
    Sort(a,n); puts("sorted:"); show(a,n);
    return 0;
}
