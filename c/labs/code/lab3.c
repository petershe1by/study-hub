#include <stdio.h>
#include <string.h>
int input(int a[],int n){
    for(int i=0;i<n;i++) if(scanf("%d",&a[i])!=1) return 0;
    return 1;
}
void output(const int a[],int n){
    for(int i=0;i<n;i++) printf("%d ",a[i]);
    puts("");
}
int maximum(const int a[],int n){
    int x=a[0];
    for(int i=1;i<n;i++) if(a[i]>x) x=a[i];
    return x;
}
int minimum(const int a[],int n){
    int x=a[0];
    for(int i=1;i<n;i++) if(a[i]<x) x=a[i];
    return x;
}
double mean(const int a[],int n){
    double s=0;
    for(int i=0;i<n;i++) s+=a[i];
    return s/n;
}
int find(const int a[],int n,int x){
    for(int i=0;i<n;i++) if(a[i]==x) return i;
    return -1;
}
void swap(int *a,int *b){
    int t=*a; *a=*b; *b=t;
}
void sort(int a[],int n){
    for(int i=0;i<n-1;i++){
        int k=i;
        for(int j=i+1;j<n;j++) if(a[j]<a[k]) k=j;
        swap(&a[i],&a[k]);
    }
}
void compact(char *s){
    char *w=s;
    while(*s){
        if(*s!=' ') *w++=*s;
        ++s;
    }
    *w='\0';
}
int main(void){
    int a[10],x,ch;
    char line[256];
    if(!input(a,10) || scanf("%d",&x)!=1) return 1;
    output(a,10);
    printf("min=%d max=%d mean=%.2f pos=%d\n",
           minimum(a,10),maximum(a,10),mean(a,10),find(a,10,x));
    sort(a,10); output(a,10);
    while((ch=getchar())!='\n' && ch!=EOF) {}
    if(!fgets(line,sizeof line,stdin)) return 1;
    line[strcspn(line,"\r\n")]='\0';
    compact(line); puts(line);
    return 0;
}
