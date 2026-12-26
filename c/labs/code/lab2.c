#include <stdio.h>
void draw(int n,char ch){
    for(int i=1;i<=n;i++){
        for(int j=0;j<n-i;j++) putchar(' ');
        for(int j=0;j<2*i-1;j++) putchar(ch);
        putchar('\n');
    }
}
int prime(int x){
    if(x<2) return 0;
    for(int d=2;d<=x/d;d++) if(x%d==0) return 0;
    return 1;
}
int first_pair(int n){
    for(int p=2;p<=n/2;p++)
        if(prime(p) && prime(n-p)) return p;
    return 0;
}
int g=0;
void trace(void){
    int a=0;
    static int s=0;
    ++g; ++a; ++s;
    printf("g=%d a=%d s=%d\n",g,a,s);
}
int main(void){
    draw(5,'*'); draw(10,'#');
    trace(); trace(); trace();
    for(int n=4;n<=2000;n+=2){
        int p=first_pair(n);
        if(!p) return 1;
        printf("%d=%d+%d\n",n,p,n-p);
    }
    return 0;
}
